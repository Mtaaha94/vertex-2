import nodemailer from 'nodemailer';
import { ObjectId } from 'mongodb';
import type { LeadRecord } from './server.ts';
import { rfpAttachmentBucket } from './mongoStore.ts';

const MAX_EMAIL_ATTACHMENT_BYTES = 10 * 1024 * 1024;

function isGoogleBookingUrl(value: string | undefined): boolean {
  return !!value && value.startsWith('https://calendar.google.com/calendar/appointments/schedules/');
}

function mailSettings(type: LeadRecord['type']) {
  const from = type === 'contact' ? process.env.CONTACT_FROM_EMAIL : process.env.RFP_FROM_EMAIL;
  const bookingUrl = type === 'contact' ? process.env.CONTACT_BOOKING_URL : process.env.RFP_BOOKING_URL;
  const provider = process.env.MAIL_PROVIDER?.trim().toLowerCase() || 'smtp';
  const configured = !!from && isGoogleBookingUrl(bookingUrl) && (provider === 'brevo'
    ? !!process.env.BREVO_API_KEY
    : !!process.env.SMTP_USER && !!process.env.SMTP_APP_PASSWORD);
  return { from: from?.trim() || '', bookingUrl: bookingUrl?.trim() || '', provider, configured };
}

interface MailMessage {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  attachment?: { filename: string; id: string };
}

async function sendMail(message: MailMessage, provider: string): Promise<void> {
  if (provider === 'brevo') {
    const chunks: Buffer[] = [];
    if (message.attachment) {
      for await (const chunk of rfpAttachmentBucket().openDownloadStream(new ObjectId(message.attachment.id))) {
        chunks.push(Buffer.from(chunk));
      }
    }
    const attachment = message.attachment
      ? [{ name: message.attachment.filename, content: Buffer.concat(chunks).toString('base64') }]
      : undefined;
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY || '', 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'The Apps Vertex', email: message.from },
        to: [{ email: message.to }], replyTo: { email: message.replyTo },
        subject: message.subject,
        htmlContent: `<div style="white-space:pre-wrap;font-family:Arial,sans-serif">${message.text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`,
        textContent: message.text,
        ...(attachment ? { attachment } : {}),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`Brevo API returned ${response.status}`);
    return;
  }
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    requireTLS: Number(process.env.SMTP_PORT || 587) === 587,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_APP_PASSWORD },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000,
  });
  await transport.sendMail({
    from: { name: 'The Apps Vertex', address: message.from },
    to: message.to, replyTo: message.replyTo, subject: message.subject, text: message.text,
    attachments: message.attachment ? [{
      filename: message.attachment.filename,
      content: rfpAttachmentBucket().openDownloadStream(new ObjectId(message.attachment.id)),
    }] : [],
  });
}

export async function sendLeadNotifications(lead: LeadRecord, baseUrl: string): Promise<{
  customerSent: boolean;
  internalSent: boolean;
}> {
  const settings = mailSettings(lead.type);
  if (!settings.configured) return { customerSent: false, internalSent: false };
  const adminUrl = `${baseUrl}/admin?lead=${encodeURIComponent(lead.id)}`;
  const attachmentLine = lead.attachment
    ? `${lead.attachment.filename} (${(lead.attachment.size / 1024 / 1024).toFixed(1)} MB)${lead.attachment.size > MAX_EMAIL_ATTACHMENT_BYTES ? ' — download from the admin CRM; too large for email' : ' — attached to this email'}`
    : 'None';
  const customerText = lead.type === 'contact'
    ? `Hi ${lead.name},\n\nThank you for contacting The Apps Vertex. We received your message and will reply within 1 business day.\n\nYou can book a call at any available time here:\n${settings.bookingUrl}\n\nReply to this email if you need to add anything.\n\nThe Apps Vertex team`
    : `Hi ${lead.name},\n\nThank you for sending your project brief to The Apps Vertex. Our team will review it and respond within 1–2 business days.\n\nIf any documents are missing, just reply to this email and attach them. A discovery call is optional while we review your requirements. If you would like one, book here:\n${settings.bookingUrl}\n\nReference: ${lead.referenceCode || lead.id}\n\nThe Apps Vertex team`;
  const internalText = `New ${lead.type === 'contact' ? 'contact inquiry' : 'RFP submission'}\n\nSubmitted: ${lead.createdAt}\nReference: ${lead.referenceCode || lead.id}\nName: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || 'Not provided'}\nCompany: ${lead.company || 'Not provided'}\n${lead.type === 'contact' ? `Area of interest: ${lead.service || 'Not provided'}` : `Role: ${lead.role || 'Not provided'}\nServices: ${(lead.services || []).join(', ') || 'Not provided'}\nEngagement model: ${lead.engagementModel || 'Not provided'}\nTimeline: ${lead.timeline || 'Not provided'}\nProject deadline: ${lead.projectDeadline || 'Not provided'}\nBudget: ${lead.budgetRange || 'Not provided'}`}\n\nMessage / scope:\n${lead.message}\n\nAttachment: ${attachmentLine}\nAdmin CRM: ${adminUrl}\n\nReply to this email to reach ${lead.name} directly.`;
  const smallAttachment = lead.attachment && lead.attachment.size <= MAX_EMAIL_ATTACHMENT_BYTES
    ? { id: lead.attachment.id, filename: lead.attachment.filename } : undefined;
  const [customer, internal] = await Promise.allSettled([
    sendMail({ from: settings.from, to: lead.email, replyTo: settings.from,
      subject: lead.type === 'contact' ? 'We received your message | The Apps Vertex' : 'We received your project brief | The Apps Vertex', text: customerText }, settings.provider),
    sendMail({ from: settings.from, to: settings.from, replyTo: lead.email,
      subject: `${lead.type === 'contact' ? 'New contact inquiry' : 'New RFP'} — ${lead.referenceCode || lead.name}`, text: internalText,
      attachment: smallAttachment }, settings.provider),
  ]);
  if (customer.status === 'rejected') console.error('Customer email delivery failed:', customer.reason);
  if (internal.status === 'rejected') console.error('Internal email delivery failed:', internal.reason);
  return { customerSent: customer.status === 'fulfilled', internalSent: internal.status === 'fulfilled' };
}
