import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Download, Eye, Lock, LogOut, Paperclip, RefreshCw } from 'lucide-react';
import { BRAND } from '../config/brand';
import { STATIC_ROUTE_SEO } from '../data/seo';
import { SeoHead } from '../components/SeoHead';
import { ThemeButton } from '../components/ThemeButton';

interface LeadItem {
  id: string;
  type: 'contact' | 'rfp';
  referenceCode?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  service?: string;
  services?: string[];
  engagementModel?: string;
  budgetRange?: string;
  timeline?: string;
  projectDeadline?: string;
  message: string;
  attachment?: { id: string; filename: string; mimeType: string; size: number };
  status: 'new' | 'reviewing' | 'qualified' | 'archived';
  notes?: string;
  createdAt: string;
}

function canPreview(attachment: LeadItem['attachment']): boolean {
  return !!attachment && (attachment.mimeType === 'application/pdf' || attachment.mimeType === 'text/plain' || attachment.mimeType.startsWith('image/'));
}

export function AdminCrmPage() {
  const seo = STATIC_ROUTE_SEO['/admin'];
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('tav_admin_token') || '');
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'contact' | 'rfp'>('all');
  const [attachmentError, setAttachmentError] = useState<string | null>(null);

  const fetchLeads = useCallback(async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/leads', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem('tav_admin_token');
        setToken('');
        return;
      }
      const data = await res.json();
      if (data.ok) {
        setLeads(data.leads);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchLeads(token);
    }
  }, [token, fetchLeads]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setAuthError(data.error || 'Authentication failed.');
      return;
    }
    sessionStorage.setItem('tav_admin_token', data.token);
    setToken(data.token);
    setPasscode('');
  }

  async function updateStatus(id: string, status: LeadItem['status']) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.status === 401) {
      sessionStorage.removeItem('tav_admin_token');
      setToken('');
      return;
    }
    const data = await res.json();
    if (data.ok) {
      setLeads((prev) => prev.map((item) => (item.id === id ? data.lead : item)));
    }
  }

  async function handleLogout() {
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Local state is cleared even if the server is temporarily unreachable.
      }
    }
    sessionStorage.removeItem('tav_admin_token');
    setToken('');
  }

  async function openAttachment(lead: LeadItem, view: boolean) {
    if (!lead.attachment) return;
    setAttachmentError(null);
    const tab = view ? window.open('', '_blank') : null;
    if (view && !tab) {
      setAttachmentError('Allow pop-ups to preview this document.');
      return;
    }
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(lead.id)}/attachment${view ? '?view=1' : ''}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        tab?.close();
        sessionStorage.removeItem('tav_admin_token');
        setToken('');
        return;
      }
      if (!res.ok) throw new Error('Unable to open the attachment.');
      const url = URL.createObjectURL(await res.blob());
      if (view && tab) {
        tab.location.href = url;
      } else {
        const link = document.createElement('a');
        link.href = url;
        link.download = lead.attachment.filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
      window.setTimeout(() => URL.revokeObjectURL(url), 300_000);
    } catch {
      tab?.close();
      setAttachmentError('Unable to open the attachment. Please try again.');
    }
  }

  const visibleLeads =
    filterType === 'all' ? leads : leads.filter((item) => item.type === filterType);

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path="/admin" noindex />

      <section className="bg-black text-white min-h-[80vh] py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          {!token ? (
            <div className="max-w-md mx-auto bg-[#151414] border border-white/15 rounded-[40px] p-8 sm:p-10">
              <div className="w-12 h-12 rounded-full bg-[#88FF2A] text-black flex items-center justify-center mb-6">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-2">
                {BRAND.name} Lead &amp; RFP CRM
              </h1>
              <p className="text-sm text-white/60 mb-7 leading-relaxed">
                Enter your internal access code to view contact inquiries and project briefs.
              </p>

              {authError && (
                <div className="mb-5 p-3.5 rounded-2xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-2"
                  >
                    Access Code
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter passcode"
                    className="w-full px-4 py-3.5 rounded-2xl bg-black border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#88FF2A]"
                  />
                </div>
                <ThemeButton type="submit" label="Sign In" className="w-full justify-center" />
              </form>
            </div>
          ) : (
            <div className="space-y-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#151414] border border-white/15 rounded-[32px] p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#88FF2A] mb-1">
                    Internal Operations
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    {BRAND.name} CRM Workspace
                  </h1>
                  <p className="text-sm text-white/60 mt-1">
                    {leads.length} total recorded contact inquiries and RFP submissions
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fetchLeads(token)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-xs font-semibold text-white hover:border-[#88FF2A] hover:text-[#88FF2A] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#88FF2A] text-black text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {(['all', 'contact', 'rfp'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilterType(t)}
                    className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      filterType === t
                        ? 'bg-[#88FF2A] text-black'
                        : 'bg-[#151414] border border-white/15 text-white/75 hover:border-[#88FF2A]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {attachmentError && <p role="alert" className="rounded-2xl border border-red-500/40 bg-red-950/60 p-4 text-sm text-red-200">{attachmentError}</p>}

              {loading ? (
                <div className="bg-[#151414] border border-white/15 rounded-[28px] p-8 text-sm text-white/65">
                  Loading submissions...
                </div>
              ) : visibleLeads.length === 0 ? (
                <div className="bg-[#151414] border border-white/15 rounded-[28px] p-8 text-sm text-white/65">
                  No submissions recorded yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-[#0D0D0D] border border-white/15 hover:border-white/30 rounded-[28px] p-6 sm:p-7 space-y-3 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs font-mono text-white/55">
                          <span className="text-[#88FF2A]">{lead.type.toUpperCase()}</span>
                          {lead.referenceCode ? ` · ${lead.referenceCode}` : ''} ·{' '}
                          {new Date(lead.createdAt).toLocaleString()}
                        </div>
                        <select
                          aria-label={`Update status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            updateStatus(lead.id, e.target.value as LeadItem['status'])
                          }
                          className="px-3.5 py-2 rounded-xl border border-white/20 text-xs font-semibold bg-black text-white focus:outline-none focus:border-[#88FF2A]"
                        >
                          <option value="new">New</option>
                          <option value="reviewing">Reviewing</option>
                          <option value="qualified">Qualified</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>

                      <div>
                        <h2 className="font-display text-lg font-semibold text-white">
                          {lead.name}{' '}
                          <span className="text-sm font-normal text-white/55">({lead.email})</span>
                        </h2>
                        {(lead.company || lead.role) && (
                          <p className="text-xs text-white/50 mt-0.5">
                            {[lead.company, lead.role].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        {lead.phone && <p className="text-xs text-white/65 mt-1">Phone: {lead.phone}</p>}
                      </div>

                      {lead.services && lead.services.length > 0 && (
                        <p className="text-xs text-[#88FF2A] font-medium">
                          Services: {lead.services.join(', ')}
                          {lead.engagementModel ? ` · ${lead.engagementModel}` : ''}
                          {lead.budgetRange ? ` · ${lead.budgetRange}` : ''}
                        </p>
                      )}

                      <p className="text-sm text-white/75 leading-relaxed">{lead.message}</p>
                      {lead.projectDeadline && <p className="text-xs text-white/65">Project deadline: {lead.projectDeadline}</p>}
                      {lead.attachment && (
                        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-[#151414] p-3 sm:p-4">
                          <Paperclip className="h-5 w-5 shrink-0 text-[#88FF2A]" aria-hidden="true" />
                          <button
                            type="button"
                            onClick={() => openAttachment(lead, canPreview(lead.attachment))}
                            className="min-w-0 flex-1 break-all text-left text-sm text-white/85 underline-offset-4 hover:text-[#88FF2A] hover:underline"
                            title="Open attachment"
                          >
                            {lead.attachment.filename} <span className="text-white/50">({(lead.attachment.size / 1024 / 1024).toFixed(1)} MB)</span>
                          </button>
                          {canPreview(lead.attachment) && (
                            <button type="button" onClick={() => openAttachment(lead, true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-xs font-semibold text-white hover:border-[#88FF2A]">
                              <Eye className="h-4 w-4" aria-hidden="true" /> View
                            </button>
                          )}
                          <button type="button" onClick={() => openAttachment(lead, false)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#88FF2A] px-4 text-xs font-semibold text-black hover:bg-white">
                            <Download className="h-4 w-4" aria-hidden="true" /> Download
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
