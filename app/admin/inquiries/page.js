'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone, Mail, MessageCircle, Search, Inbox, CheckCircle2, Clock, XCircle,
  Calendar, IndianRupee, FileText, User, Tag, ChevronDown, ChevronUp,
  TrendingUp, ArrowUpRight, Filter, MoreHorizontal, Copy, ExternalLink
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import Link from 'next/link';

const STATUSES = [
  { key: 'new',       label: 'New',       color: '#D4AF37', icon: Inbox },
  { key: 'contacted', label: 'Contacted', color: '#3b82f6', icon: Clock },
  { key: 'won',       label: 'Won',       color: '#22c55e', icon: CheckCircle2 },
  { key: 'lost',      label: 'Lost',      color: '#ef4444', icon: XCircle },
];

const PHONE = '919829736943';

function StatusBadge({ status }) {
  const s = STATUSES.find(x => x.key === status) || STATUSES[0];
  const Icon = s.icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase border" style={{ color: s.color, borderColor: `${s.color}55` }}>
      <Icon className="w-3 h-3" /> {s.label}
    </span>
  );
}

function timeAgo(dateStr) {
  const d = new Date(dateStr);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff/86400)}d ago`;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function InquiryRow({ inq, expanded, onToggle, onUpdate }) {
  const [notes, setNotes] = useState(inq.notes || '');
  const [savingNotes, setSavingNotes] = useState(false);

  const setStatus = async (status) => {
    await onUpdate(inq.id, { status });
  };
  const saveNotes = async () => {
    setSavingNotes(true);
    await onUpdate(inq.id, { notes });
    setSavingNotes(false);
    toast.success('Notes saved');
  };
  const copy = (txt) => { navigator.clipboard.writeText(txt); toast.success('Copied'); };

  const waMsg = encodeURIComponent(`Hi ${inq.name}, this is Sajjan Suthar regarding your inquiry about ${inq.project_type || 'your project'}. Thank you for reaching out.`);

  return (
    <motion.div layout className="border border-white/5 hover:border-[#D4AF37]/30 transition-colors">
      <button onClick={onToggle} className="w-full text-left p-5 grid grid-cols-12 gap-4 items-center hover:bg-white/[0.02] transition-colors">
        <div className="col-span-12 md:col-span-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full glass-gold flex items-center justify-center flex-shrink-0">
            <span className="font-serif text-sm text-[#D4AF37]">{inq.name?.[0]?.toUpperCase() || '?'}</span>
          </div>
          <div className="min-w-0">
            <div className="font-medium truncate">{inq.name || 'Unknown'}</div>
            <div className="text-xs text-[#BFBFBF] truncate">{inq.email}</div>
          </div>
        </div>
        <div className="col-span-6 md:col-span-3 text-sm text-[#BFBFBF] truncate">
          <div className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] mb-0.5">Project</div>
          {inq.project_type || '\u2014'}
        </div>
        <div className="col-span-6 md:col-span-2 text-sm text-[#BFBFBF]">
          <div className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] mb-0.5">Budget</div>
          {inq.budget || '\u2014'}
        </div>
        <div className="col-span-6 md:col-span-2">
          <StatusBadge status={inq.status} />
        </div>
        <div className="col-span-6 md:col-span-2 flex items-center justify-end gap-3">
          <span className="text-xs text-[#BFBFBF]">{timeAgo(inq.created_at)}</span>
          {expanded ? <ChevronUp className="w-4 h-4 text-[#D4AF37]" /> : <ChevronDown className="w-4 h-4 text-[#D4AF37]" />}
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/5">
            <div className="p-6 grid lg:grid-cols-3 gap-6 bg-black/40">
              {/* Details */}
              <div className="lg:col-span-2 space-y-5">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2">Description</div>
                  <p className="text-[#BFBFBF] leading-relaxed">{inq.description || 'No description provided.'}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-1">Phone</div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{inq.phone || '\u2014'}</span>
                      {inq.phone && <button onClick={() => copy(inq.phone)} className="text-[#BFBFBF] hover:text-[#D4AF37]"><Copy className="w-3 h-3" /></button>}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-1">Submitted</div>
                    <div className="text-sm">{new Date(inq.created_at).toLocaleString('en-IN')}</div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2">Private Notes</div>
                  <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Add internal notes about this lead..." className="bg-transparent border border-white/15 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] text-sm" />
                  <Button onClick={saveNotes} disabled={savingNotes} size="sm" variant="outline" className="mt-2 border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black rounded-none text-[10px] tracking-[0.2em] uppercase">
                    {savingNotes ? 'Saving...' : 'Save Notes'}
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">Quick Reply</div>
                <a href={`https://wa.me/91${(inq.phone || '').replace(/\D/g,'').slice(-10)}?text=${waMsg}`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 border border-white/10 hover:border-[#25D366] hover:bg-[#25D366]/5 transition-all group">
                  <span className="flex items-center gap-3"><MessageCircle className="w-4 h-4 text-[#25D366]" /> WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#BFBFBF] group-hover:text-[#25D366]" />
                </a>
                <a href={`tel:${inq.phone}`} className="flex items-center justify-between p-3 border border-white/10 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all group">
                  <span className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#D4AF37]" /> Call</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#BFBFBF] group-hover:text-[#D4AF37]" />
                </a>
                <a href={`mailto:${inq.email}?subject=Re: Your inquiry to Sajjan Suthar Atelier&body=Dear ${inq.name},%0D%0A%0D%0AThank you for your inquiry about ${inq.project_type || 'a custom commission'}.%0D%0A%0D%0A`} className="flex items-center justify-between p-3 border border-white/10 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all group">
                  <span className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#D4AF37]" /> Email</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#BFBFBF] group-hover:text-[#D4AF37]" />
                </a>

                <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mt-6">Update Status</div>
                <div className="grid grid-cols-2 gap-2">
                  {STATUSES.map(s => {
                    const Icon = s.icon;
                    const active = inq.status === s.key;
                    return (
                      <button key={s.key} onClick={() => setStatus(s.key)} className="flex items-center gap-2 p-2.5 border text-xs tracking-wider uppercase transition-all" style={{ borderColor: active ? s.color : 'rgba(255,255,255,0.1)', color: active ? s.color : '#BFBFBF', background: active ? `${s.color}10` : 'transparent' }}>
                        <Icon className="w-3 h-3" /> {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function InquiriesDashboard() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      setInquiries(data.inquiries || []);
    } catch { toast.error('Failed to load inquiries'); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onUpdate = async (id, patch) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(patch) });
      if (res.ok) {
        setInquiries(prev => prev.map(i => i.id === id ? { ...i, ...patch } : i));
      }
    } catch { toast.error('Update failed'); }
  };

  const stats = useMemo(() => {
    const total = inquiries.length;
    const counts = STATUSES.reduce((acc, s) => { acc[s.key] = inquiries.filter(i => (i.status || 'new') === s.key).length; return acc; }, {});
    const last7 = inquiries.filter(i => (Date.now() - new Date(i.created_at).getTime()) < 7 * 86400 * 1000).length;
    return { total, ...counts, last7 };
  }, [inquiries]);

  const filtered = useMemo(() => {
    let list = [...inquiries];
    if (statusFilter !== 'all') list = list.filter(i => (i.status || 'new') === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(i =>
        (i.name || '').toLowerCase().includes(q) ||
        (i.email || '').toLowerCase().includes(q) ||
        (i.phone || '').toLowerCase().includes(q) ||
        (i.project_type || '').toLowerCase().includes(q) ||
        (i.description || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [inquiries, search, statusFilter]);

  return (
    <div className="bg-[#080808] text-white min-h-screen">
      <header className="border-b border-white/5 py-6 sticky top-0 z-30 bg-black/80 backdrop-blur">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center">
              <span className="font-serif text-[#D4AF37] italic">S</span>
            </div>
            <div className="leading-none">
              <div className="font-serif text-lg">Studio Admin</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#BFBFBF] mt-0.5">Inquiries Dashboard</div>
            </div>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/admin" className="text-xs tracking-[0.2em] uppercase text-[#BFBFBF] hover:text-[#D4AF37] transition-colors">Upload Studio</Link>
            <Link href="/" className="text-xs tracking-[0.2em] uppercase text-[#BFBFBF] hover:text-[#D4AF37] transition-colors">View Site &rarr;</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">CRM</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-3">
            Client <em className="italic gradient-gold">Inquiries.</em>
          </h1>
          <p className="text-[#BFBFBF] text-lg">Every lead that walks through the door. Triage. Respond. Win.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
          <div className="glass p-5">
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#BFBFBF] mb-2">Total</div>
            <div className="font-serif text-4xl">{stats.total}</div>
            <div className="text-xs text-[#BFBFBF] mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3 text-[#D4AF37]" /> {stats.last7} this week</div>
          </div>
          {STATUSES.map(s => {
            const Icon = s.icon;
            return (
              <button key={s.key} onClick={() => setStatusFilter(statusFilter === s.key ? 'all' : s.key)} className="glass p-5 text-left hover:bg-white/[0.06] transition-colors group" style={{ borderColor: statusFilter === s.key ? s.color : undefined }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[10px] tracking-[0.3em] uppercase" style={{ color: s.color }}>{s.label}</div>
                  <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                </div>
                <div className="font-serif text-4xl" style={{ color: s.color }}>{stats[s.key] || 0}</div>
                <div className="text-xs text-[#BFBFBF] mt-2">{statusFilter === s.key ? 'Filtering' : 'Click to filter'}</div>
              </button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="glass p-4 mb-6 flex flex-col md:flex-row gap-3 md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email, phone, project, description..." className="bg-transparent border-0 border-b border-white/15 rounded-none pl-10 focus-visible:ring-0 focus-visible:border-[#D4AF37]" />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-transparent border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37] [&>option]:bg-black">
              <option value="all">All statuses</option>
              {STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </div>
          <Button onClick={load} variant="outline" size="sm" className="border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black rounded-none text-[10px] tracking-[0.2em] uppercase">
            Refresh
          </Button>
        </div>

        {/* Inquiries list */}
        <div className="glass divide-y divide-white/5">
          {loading ? (
            <div className="p-16 text-center text-[#BFBFBF]">Loading inquiries...</div>
          ) : filtered.length === 0 ? (
            <div className="p-16 text-center">
              <Inbox className="w-12 h-12 text-[#D4AF37]/30 mx-auto mb-4" />
              <div className="font-serif text-2xl mb-2">No inquiries {search || statusFilter !== 'all' ? 'match your filter' : 'yet'}</div>
              <div className="text-[#BFBFBF] text-sm">{search || statusFilter !== 'all' ? 'Try clearing filters.' : 'When clients submit the inquiry form, they appear here.'}</div>
            </div>
          ) : (
            filtered.map(inq => (
              <InquiryRow
                key={inq.id}
                inq={inq}
                expanded={expandedId === inq.id}
                onToggle={() => setExpandedId(expandedId === inq.id ? null : inq.id)}
                onUpdate={onUpdate}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
