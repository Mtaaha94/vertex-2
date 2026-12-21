import Busboy from 'busboy';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { deleteRfpAttachment, rfpAttachmentBucket } from './mongoStore.ts';

export const MAX_RFP_ATTACHMENT_BYTES = 50 * 1024 * 1024;

const MIME_BY_EXTENSION: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.txt': 'text/plain',
  '.rtf': 'application/rtf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

export interface RfpAttachment {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
}

export class AttachmentUploadError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export async function parseRfpMultipart(request: NodeJS.ReadableStream & { headers: Record<string, unknown> }): Promise<{
  fields: Record<string, string>;
  attachment?: RfpAttachment;
}> {
  const fields: Record<string, string> = {};
  let attachment: RfpAttachment | undefined;
  let uploadPromise: Promise<void> | undefined;
  let uploadId: string | undefined;
  let issue: AttachmentUploadError | undefined;

  const parser = Busboy({
    headers: request.headers as Record<string, string>,
    limits: { fileSize: MAX_RFP_ATTACHMENT_BYTES, files: 1, fields: 20, parts: 21, fieldSize: 10_000 },
  });

  parser.on('field', (name, value, info) => {
    if (info.valueTruncated || info.nameTruncated) {
      issue = new AttachmentUploadError('A form field is too long.');
    } else {
      fields[name] = value;
    }
  });
  parser.on('filesLimit', () => { issue = new AttachmentUploadError('Please attach only one file.'); });
  parser.on('fieldsLimit', () => { issue = new AttachmentUploadError('Too many form fields.'); });
  parser.on('partsLimit', () => { issue = new AttachmentUploadError('Too many form parts.'); });
  parser.on('file', (field, file, info) => {
    if (field !== 'attachment') {
      issue = new AttachmentUploadError('Unexpected file field.');
      file.resume();
      return;
    }
    const filename = path.basename((info.filename || '').replace(/\\/g, '/'))
      .replace(/[\x00-\x1f\x7f"<>]/g, '_').slice(0, 180);
    const mimeType = MIME_BY_EXTENSION[path.extname(filename).toLowerCase()];
    if (!filename || !mimeType) {
      issue = new AttachmentUploadError('Use a PDF, Word, Excel, PowerPoint, text, or image file.', 415);
      file.resume();
      return;
    }
    file.on('limit', () => {
      issue = new AttachmentUploadError('The attachment must be 50 MB or smaller.', 413);
    });
    file.on('data', (chunk: Buffer) => { if (attachment) attachment.size += chunk.length; });
    const upload = rfpAttachmentBucket().openUploadStream(filename, { metadata: { mimeType } });
    uploadId = upload.id.toString();
    uploadPromise = pipeline(file, upload);
    attachment = { id: uploadId, filename, mimeType, size: 0 };
  });

  try {
    await new Promise<void>((resolve, reject) => {
      parser.once('close', resolve);
      parser.once('error', reject);
      request.once('error', reject);
      request.once('aborted', () => parser.destroy(new Error('Upload aborted.')));
      request.pipe(parser);
    });
    await uploadPromise;
    if (issue) throw issue;
    if (attachment && attachment.size === 0) throw new AttachmentUploadError('The attachment is empty.');
    return { fields, attachment };
  } catch (error) {
    if (uploadPromise) await uploadPromise.catch(() => undefined);
    if (uploadId) await deleteRfpAttachment(uploadId).catch(() => undefined);
    if (error instanceof AttachmentUploadError) throw error;
    throw new AttachmentUploadError('Unable to read the attachment. Please try again.');
  }
}
