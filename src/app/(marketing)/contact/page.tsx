'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Clock,
  ShieldCheck,
  Sparkles,
  Send,
  Zap,
  Calendar,
  Lock,
  ChevronDown,
  Check,
  Layers,
  Award,
  TrendingUp,
  Compass,
  HelpCircle,
  Activity,
  FileText,
  Sliders,
  DollarSign,
  Briefcase,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const SERVICES_OPTIONS = [
  'Search Engine Optimization (SEO)',
  'Google Ads & Performance Marketing',
  'Social Media Marketing',
  'Meta Ads & Paid Social',
  'Website Design & Development',
  'Content Marketing & Strategy',
  'Branding & Creative Design',
  'Local SEO & Google Business Profile Optimization',
  'Full-Funnel Growth Strategy',
];

const BUDGET_OPTIONS = [
  'Under ₹1,00,000 / month',
  '₹1,00,000 – ₹2,50,000 / month',
  '₹2,50,000 – ₹5,00,000 / month',
  '₹5,00,000 – ₹10,00,000 / month',
  '₹10,00,000+ / month (Enterprise)',
  'Project-Based / Undecided',
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 7–14 Days)',
  'Next 30 Days',
  'Next Quarter (Q2/Q3)',
  'Exploring Possibilities',
];

const FAQ_ITEMS = [
  {
    question: 'How quickly can we launch after initiating contact?',
    answer:
      'Following your initial consultation, we complete your comprehensive competitor and account forensics within 48 hours. Once strategic roadmaps and asset access are approved, campaigns typically go live within 7 to 10 business days.',
  },
  {
    question: 'Do we own our ad accounts, creative assets, and analytics data?',
    answer:
      '100% yes. Unlike legacy agencies that lock your assets inside proprietary agency accounts, all campaigns, pixel data, creative designs, and tracking properties are built directly inside your brand-owned accounts. You retain full ownership at all times.',
  },
  {
    question: 'Do you require long-term 12-month lock-in contracts?',
    answer:
      'No. We operate in high-accountability 90-day performance sprints. We believe agency partnerships should be earned continuously through verified ROI and compounding growth, not legal handcuffs.',
  },
  {
    question: 'Who actually works on our account on a day-to-day basis?',
    answer:
      'NovaSpark operates on a strict Senior Practitioner model. Your account is directly engineered and managed by senior media buyers, SEO strategists, and creative directors with at least 5 years of verified experience. We never pass client work off to junior interns.',
  },
  {
    question: 'Do you work with competing brands in the same local market?',
    answer:
      'Never. We enforce a strict Category Exclusivity clause. When we partner with a brand in a specific geographic sector or niche (e.g. Luxury Jewelry in Eastern India or Super-Specialty Healthcare), we reject inquiries from direct local competitors.',
  },
];

export default function ContactPage() {
  // Active Consultation Tab
  const [activeTab, setActiveTab] = useState<'proposal' | 'audit' | 'fastcall'>('proposal');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    service: 'Full-Funnel Growth Strategy',
    budget: '₹1,00,000 – ₹2,50,000 / month',
    timeline: 'Immediate (Within 7–14 Days)',
    competitor: '',
    message: '',
    honeypot: '', // Spam bot protection
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string; leadId?: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    // Client validation
    if (!formData.name.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter your full name.' });
      setLoading(false);
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid business email address.' });
      setLoading(false);
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatusMessage({ type: 'error', text: 'Please provide some details about your project or goals (min 10 characters).' });
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        message: activeTab === 'audit' 
          ? `[FREE AUDIT REQUEST] Competitor: ${formData.competitor || 'None stated'}. Message: ${formData.message}`
          : activeTab === 'fastcall'
          ? `[FAST DISCOVERY CALL REQUEST] Preferred Timeline: ${formData.timeline}. Message: ${formData.message}`
          : formData.message,
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setStatusMessage({
        type: 'success',
        text: data.message || 'Thank you! Your strategic briefing has been routed directly to our senior directors.',
        leadId: data.leadId,
      });

      // Clear form on success
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        website: '',
        service: 'Full-Funnel Growth Strategy',
        budget: '₹1,00,000 – ₹2,50,000 / month',
        timeline: 'Immediate (Within 7–14 Days)',
        competitor: '',
        message: '',
        honeypot: '',
      });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Network error occurred. Please try again.';
      setStatusMessage({
        type: 'error',
        text: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi NovaSpark Team, I am interested in exploring a custom growth strategy for my business. Can we connect?`
  );

  return (
    <div className="flex flex-col w-full overflow-hidden bg-white">
      {/* ═══════════════════════════════════════════════════════════
          HERO NARRATIVE: THE TURNING POINT
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-20 bg-gradient-to-b from-[#F7F9FC] via-white to-white overflow-hidden border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <ScrollReveal>
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                Start a Conversation
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="font-display font-black text-4xl sm:text-6xl text-[#071B70] tracking-tight leading-[1.06]">
                Let&apos;s Talk About <br />
                <span className="text-[#087CCB]">Your Next Big Move.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                No junior account managers. No generic pitch decks. Tell us your revenue ambitions and where you want your brand to be in 90 days.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={260} className="pt-2">
              <div className="inline-flex flex-wrap items-center justify-center gap-4 px-5 py-2.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs text-slate-700">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <strong className="text-[#071B70]">IST Hours:</strong> 09:30 AM – 07:00 PM
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="text-[#087CCB] font-semibold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Response &lt; 2 Hours
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="font-medium">100% Mutual NDA</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MAIN INTERACTIVE CONSULTATION ENGINE
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-8 lg:py-12 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Consultation Mode Switcher */}
          <div className="max-w-xl mx-auto mb-6">
            <div className="p-1 rounded-2xl bg-[#F7F9FC] border border-slate-200/90 flex items-center justify-between gap-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveTab('proposal')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'proposal'
                    ? 'bg-[#071B70] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/80'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Custom Proposal</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('audit')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'audit'
                    ? 'bg-[#071B70] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/80'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Competitor Audit</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('fastcall')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'fastcall'
                    ? 'bg-[#071B70] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/80'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Fast Discovery Call</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Unified Architecture Card with Happy Client Photo & Direct Channels */}
            <div className="lg:col-span-5 flex">
              <div className="card-tactile w-full h-full flex flex-col overflow-hidden bg-white">
                {/* Happy Client Visual Header */}
                <div className="relative h-44 sm:h-48 w-full shrink-0 overflow-hidden bg-slate-100">
                  <Image
                    src="/images/contact_happy_client.jpg"
                    alt="Happy client reviewing growth blueprint with NovaSpark strategist"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B70]/90 via-[#071B70]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-semibold uppercase tracking-wider text-white mb-1.5">
                      {activeTab === 'proposal' && (
                        <>
                          <Briefcase className="w-3 h-3 text-[#FFC400]" />
                          <span>Full-Funnel Growth Architecture</span>
                        </>
                      )}
                      {activeTab === 'audit' && (
                        <>
                          <Activity className="w-3 h-3 text-[#FFC400]" />
                          <span>Whitespace &amp; Vulnerability Audit</span>
                        </>
                      )}
                      {activeTab === 'fastcall' && (
                        <>
                          <Calendar className="w-3 h-3 text-[#00BCEB]" />
                          <span>1-on-1 Senior Discovery Sprint</span>
                        </>
                      )}
                    </span>
                    <h2 className="font-display font-bold text-lg sm:text-xl leading-snug text-white">
                      {activeTab === 'proposal' && 'Design Your Custom 90-Day Blueprint'}
                      {activeTab === 'audit' && 'Expose Where Competitors Steal Share'}
                      {activeTab === 'fastcall' && 'Private 1-on-1 Roadmap Workshop'}
                    </h2>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  {/* Compact Live Scope Summary */}
                  <div className="rounded-xl bg-[#F7F9FC] border border-slate-200/70 p-3.5 space-y-2">
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/70">
                      <span className="font-mono-tag text-[10px] uppercase tracking-wider text-[#087CCB] font-bold">
                        Live Consultation Scope
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full">
                        Response &lt; 2 hrs
                      </span>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Practice:</span>
                        <strong className="text-[#071B70] font-semibold truncate max-w-[200px]">{formData.service}</strong>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Budget Tier:</span>
                        <strong className="text-[#071B70] font-bold">{formData.budget.split('/')[0]}</strong>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Timeline:</span>
                        <strong className="text-[#071B70] font-semibold">{formData.timeline.split('(')[0]}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Direct Contact Channels */}
                  <div className="divide-y divide-slate-100">
                    <a href="mailto:novasparkdmagency@gmail.com" className="py-2 flex items-center gap-3 group">
                      <div className="w-8 h-8 rounded-lg bg-[#EDF5FD] text-[#087CCB] flex items-center justify-center shrink-0 group-hover:bg-[#071B70] group-hover:text-white transition-colors">
                        <Mail className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono-tag uppercase tracking-wider text-slate-400">Email</div>
                        <div className="font-semibold text-xs text-[#071B70] group-hover:text-[#087CCB] truncate">
                          novasparkdmagency@gmail.com
                        </div>
                      </div>
                    </a>

                    <a href="tel:+918280788689" className="py-2 flex items-center gap-3 group">
                      <div className="w-8 h-8 rounded-lg bg-[#EDF5FD] text-[#087CCB] flex items-center justify-center shrink-0 group-hover:bg-[#071B70] group-hover:text-white transition-colors">
                        <Phone className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono-tag uppercase tracking-wider text-slate-400">Phone</div>
                        <div className="font-semibold text-xs text-[#071B70] group-hover:text-[#087CCB]">
                          +91 8280788689
                        </div>
                      </div>
                    </a>

                    <div className="py-2 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FFF8E1] text-[#FF7900] flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono-tag uppercase tracking-wider text-slate-400">Studio</div>
                        <div className="font-semibold text-xs text-[#071B70]">
                          Bhubaneswar, 751015, Odisha, India
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom WhatsApp Action */}
                  <a
                    href={`https://wa.me/918280788689?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm mt-auto"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Compact Single-Window Interactive Form */}
            <div className="lg:col-span-7 flex">
              <div className="card-tactile w-full h-full flex flex-col justify-between p-5 sm:p-6 relative overflow-hidden bg-white">
                <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-slate-100 pb-3.5">
                  <div>
                    <span className="font-mono-tag text-[10px] font-semibold uppercase tracking-widest text-[#087CCB] block">
                      {activeTab === 'proposal' && 'Growth Scope Definition'}
                      {activeTab === 'audit' && 'Competitor Intelligence Input'}
                      {activeTab === 'fastcall' && 'Discovery Sprint Scheduling'}
                    </span>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#071B70]">
                      {activeTab === 'proposal' && 'Initiate Your Strategic Growth Consultation'}
                      {activeTab === 'audit' && 'Request Your Free Competitor Teardown'}
                      {activeTab === 'fastcall' && 'Book a Private 1-on-1 Roadmap Briefing'}
                    </h3>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400 shrink-0">
                    48h Audited Turnaround
                  </span>
                </div>

                {/* Status Messages */}
                {statusMessage && (
                  <div
                    className={`mb-4 p-3 rounded-xl flex items-start gap-2.5 ${
                      statusMessage.type === 'success'
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border border-rose-200 text-rose-900'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs">
                      <p className="font-semibold">{statusMessage.text}</p>
                      {statusMessage.leadId && (
                        <p className="text-[11px] mt-0.5 text-emerald-700 font-mono-tag">
                          CRM Reference ID: {statusMessage.leadId}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Honeypot field (hidden from humans) */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Row 1: Name, Email, Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Business Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="rahul@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 82807 88689"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company, Website, Competitor */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Company / Brand
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Medallion House"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Brand Website URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://yourbrand.com"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {activeTab === 'audit' ? (
                          <span className="text-[#071B70]">Top Competitor URL *</span>
                        ) : (
                          'Top Competitor (Optional)'
                        )}
                      </label>
                      <input
                        type="text"
                        placeholder="competitorbrand.com"
                        value={formData.competitor}
                        onChange={(e) => setFormData({ ...formData, competitor: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 3: Capability, Budget, Timeline Selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Primary Capability <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
                      >
                        {SERVICES_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Monthly Budget Tier
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
                      >
                        {BUDGET_OPTIONS.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Kickoff Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
                      >
                        {TIMELINE_OPTIONS.map((tl) => (
                          <option key={tl} value={tl}>
                            {tl}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Project Details Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {activeTab === 'audit'
                        ? 'Current Digital Performance Bottleneck *'
                        : activeTab === 'fastcall'
                        ? 'Key Agenda for the 1-on-1 Session *'
                        : 'Project Details & Core Revenue Ambition *'}
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder={
                        activeTab === 'audit'
                          ? 'e.g. Our Meta Ads CAC rose 40% while our competitor dominates core Google keywords...'
                          : activeTab === 'fastcall'
                          ? 'e.g. Evaluate Google PMax vs Meta Ads ROAS for our 200+ product catalog...'
                          : 'Share your target audience, current monthly revenue, and primary 90-day growth goals...'
                      }
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all resize-none"
                    />
                  </div>

                  {/* Row 5: Submit CTA */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-skeuo-gold px-7 py-3 text-sm font-bold rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg inline-flex items-center justify-center"
                    >
                      {loading ? (
                        <span>Processing Strategic Intake...</span>
                      ) : (
                        <>
                          <span>
                            {activeTab === 'proposal' && 'Send My Inquiry — Request Custom Proposal'}
                            {activeTab === 'audit' && 'Send My Inquiry — Competitor Teardown'}
                            {activeTab === 'fastcall' && 'Send My Inquiry — Book Discovery Call'}
                          </span>
                          <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-400 font-normal">
                      Protected by strict mutual NDA • Direct director review
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STORYTELLING SECTION: THE 48-HOUR NARRATIVE JOURNEY (SKEUOMORPHIC OBSIDIAN DECK)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#0F172A] via-[#0B0F19] to-[#040711] text-white relative overflow-hidden border-y border-white/10 shadow-2xl">
        <div className="absolute inset-0 bg-grid-dark opacity-20 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#087CCB]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="badge-tag mx-auto bg-white/10 text-white border-white/20">
              <Clock className="w-3.5 h-3.5 text-[#00BCEB]" />
              <span>Radical Agency Transparency</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
              The 48-Hour Narrative: <br />
              <span className="text-[#00BCEB]">What Happens After You Inquire</span>
            </h2>
            <p className="text-base text-slate-300 font-normal leading-relaxed">
              We eliminated the traditional 3-week corporate sales pitch cycle. Here is exactly how your engagement unfolds from the moment you hit submit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                time: 'Hour 0 – 2',
                phase: 'Senior Director Intake',
                desc: 'Your submission is personally reviewed by our lead strategists. We analyze your live website, verify tracking pixels, and confirm category exclusivity.',
                badge: 'Immediate Response',
              },
              {
                time: 'Hour 2 – 12',
                phase: 'Forensic Competitor Audit',
                desc: 'Our intelligence team scrapes competitor keywords, ad creatives, and landing page funnels to uncover hidden conversion leakage in your niche.',
                badge: 'Data Diagnostics',
              },
              {
                time: 'Hour 24',
                phase: 'Custom 90-Day Blueprint',
                desc: 'We synthesize findings into a bespoke growth spreadsheet model: expected ROAS, estimated CAC reduction, and budget allocation recommendations.',
                badge: 'Tailored Model',
              },
              {
                time: 'Hour 48',
                phase: 'Strategy Briefing Session',
                desc: 'A candid 30-minute private screen-share call with our directors. Zero sales pressure. Pure, actionable strategic insight you can execute immediately.',
                badge: 'Zero Obligation',
              },
            ].map((step, idx) => (
              <div key={step.time} className="card-skeuo-dark p-7 space-y-4 relative group hover:border-[#00BCEB]/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-tag font-bold text-[#FFC400] tracking-wider uppercase">
                    {step.time}
                  </span>
                  <span className="text-[10px] font-mono-tag text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    Step 0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-lg text-white group-hover:text-[#00BCEB] transition-colors">
                  {step.phase}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {step.desc}
                </p>

                <div className="pt-2 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#00BCEB]">
                  <Check className="w-3.5 h-3.5" />
                  <span>{step.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE NOVASPARK CLIENT CHARTER: 4 CORE PROMISES
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="badge-tag mx-auto">
              <ShieldCheck className="w-3.5 h-3.5 text-[#071B70]" />
              <span>Our Agency Philosophy</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#071B70] tracking-tight">
              The NovaSpark Client Charter
            </h2>
            <p className="text-base text-slate-600 font-normal leading-relaxed">
              We built NovaSpark to be the agency we wished we could hire. These 4 foundational commitments govern every client partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: '100% Asset Ownership',
                desc: 'You own every ad account, tracking pixel, creative file, and analytics container. If you ever leave, everything remains 100% yours.',
                icon: Lock,
              },
              {
                title: 'Senior Practitioners Only',
                desc: 'No junior coordinators or outsourced contractors. Your media spend is managed directly by certified directors with 5+ years tenure.',
                icon: Award,
              },
              {
                title: 'Live Attribution Dashboards',
                desc: 'No static, cherry-picked monthly PDF reports. You receive 24/7 access to live Looker Studio dashboards tracking every rupee spent.',
                icon: Activity,
              },
              {
                title: 'Category Exclusivity',
                desc: 'We never represent your direct local competitors simultaneously. When you partner with NovaSpark, we protect your market territory.',
                icon: ShieldCheck,
              },
            ].map((charter) => {
              const Icon = charter.icon;
              return (
                <div key={charter.title} className="card-skeuomorphic p-7 space-y-4">
                  <div className="w-12 h-12 rounded-2xl skeuo-well text-[#071B70] flex items-center justify-center shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#071B70]">{charter.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{charter.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INTERACTIVE FAQ ACCORDION
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div className="badge-tag mx-auto">
              <HelpCircle className="w-3.5 h-3.5 text-[#087CCB]" />
              <span>Questions &amp; Direct Answers</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#071B70] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-slate-600 font-normal leading-relaxed">
              Clear, candid answers to everything business owners ask before booking their first discovery session.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.question}
                  className="card-skeuomorphic rounded-2xl border border-slate-200/90 overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-[#071B70]">
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#0F172A] text-[#FFC400]' : 'text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100 animate-in fade-in duration-200">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FINAL ENGAGEMENT BANNER (OBSIDIAN TITANIUM / SKEUOMORPHIC)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-b from-[#0F172A] via-[#0B0F19] to-[#05070B] border-t border-slate-800 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#00BCEB]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="badge-tag-dark mx-auto">
            <span>Direct Access • Zero Middlemen</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Stop Guessing Your Growth Numbers.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
            Let&apos;s build an audited marketing system that transforms digital attention into compounding monthly revenue.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-skeuo-gold text-base px-8 py-4 shadow-xl hover:shadow-2xl w-full sm:w-auto"
            >
              <span>Start Your Strategy Review</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </a>
            <a
              href={`https://wa.me/918280788689?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-skeuo-pearl text-base px-8 py-4 w-full sm:w-auto"
            >
              <span>Instant WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
