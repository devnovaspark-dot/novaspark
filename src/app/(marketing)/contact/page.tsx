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
              <div className="card-tactile w-full h-full flex flex-col p-5 sm:p-6 relative overflow-hidden bg-white">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                  <div>
                    <span className="font-mono-tag text-[10px] font-semibold uppercase tracking-widest text-[#087CCB] block">
                      {activeTab === 'proposal' && 'Growth Scope Definition'}
                      {activeTab === 'audit' && 'Competitor Intelligence Input'}
                      {activeTab === 'fastcall' && 'Discovery Sprint Scheduling'}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-[#071B70]">
                      {activeTab === 'proposal' && 'Initiate Your Strategic Growth Consultation'}
                      {activeTab === 'audit' && 'Request Your Free Competitor Teardown'}
                      {activeTab === 'fastcall' && 'Book a Private 1-on-1 Roadmap Briefing'}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-[#087CCB] bg-[#EDF5FD] px-2.5 py-1 rounded-full shrink-0">
                    48h Turnaround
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

                <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-3.5">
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

                  <div className="space-y-3.5">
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                    </div>

                    {/* Row 3: Capability & Budget (2 clean wide columns — zero truncation) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Primary Capability <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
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
                          className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
                        >
                          {BUDGET_OPTIONS.map((tier) => (
                            <option key={tier} value={tier}>
                              {tier}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 4: Kickoff Timeline Segmented Pills */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Desired Kickoff Timeline
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {TIMELINE_OPTIONS.map((tl) => {
                          const shortLabel = tl.split('(')[0].trim();
                          const isSelected = formData.timeline === tl;
                          return (
                            <button
                              key={tl}
                              type="button"
                              onClick={() => setFormData({ ...formData, timeline: tl })}
                              className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer truncate ${
                                isSelected
                                  ? 'bg-[#071B70] text-white border-[#071B70] shadow-xs'
                                  : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-white'
                              }`}
                            >
                              {shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 5: Project Details Message */}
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
                        className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Row 6: Clean Single-Line Submit CTA */}
                  <div className="pt-1 space-y-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#071B70] to-[#087CCB] hover:from-[#087CCB] hover:to-[#071B70] text-white text-sm font-bold tracking-wide shadow-[0_10px_24px_-6px_rgba(7,27,112,0.38)] hover:shadow-[0_14px_28px_-6px_rgba(8,124,203,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {loading ? (
                        <span>Processing Strategic Intake...</span>
                      ) : (
                        <>
                          <span>
                            {activeTab === 'proposal' && 'Send My Inquiry — Request Proposal'}
                            {activeTab === 'audit' && 'Send My Inquiry — Competitor Teardown'}
                            {activeTab === 'fastcall' && 'Send My Inquiry — Book Discovery Call'}
                          </span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-slate-400 font-normal">
                      Protected by strict mutual NDA • Direct review by NovaSpark directors
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE 48-HOUR NARRATIVE (COMPACT LIGHT TIMELINE)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-14 bg-[#F7F9FC] border-y border-slate-200/90 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5 max-w-2xl">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>48-Hour Onboarding Process</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                What Happens After You Inquire
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              No 3-week corporate sales pitch cycle. Here is how your engagement unfolds from submission to strategy call.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                time: 'Hour 0 – 2',
                phase: 'Senior Director Intake',
                desc: 'Personally reviewed by lead strategists. We check tracking pixels, site speed, and category exclusivity.',
                badge: 'Immediate Response',
              },
              {
                time: 'Hour 2 – 12',
                phase: 'Forensic Competitor Audit',
                desc: 'Our intelligence team audits competitor keywords, ad creatives, and landing funnels to spot leakage.',
                badge: 'Data Diagnostics',
              },
              {
                time: 'Hour 24',
                phase: 'Custom 90-Day Blueprint',
                desc: 'Findings synthesized into a bespoke growth model with projected ROAS, CAC targets, and budget split.',
                badge: 'Tailored Model',
              },
              {
                time: 'Hour 48',
                phase: 'Strategy Briefing Session',
                desc: 'A candid 30-minute private screen-share with our directors. Zero pressure—pure actionable insight.',
                badge: 'Zero Obligation',
              },
            ].map((step, idx) => (
              <div key={step.time} className="card-tactile p-5 bg-white flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-tag font-bold text-[#087CCB] tracking-wider uppercase">
                      {step.time}
                    </span>
                    <span className="text-[11px] font-mono-tag font-semibold text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#071B70]">
                    {step.phase}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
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
      <section className="py-12 lg:py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Our Agency Philosophy</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                The NovaSpark Client Charter
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Four foundational commitments governing every client partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: '100% Asset Ownership',
                desc: 'You own every ad account, tracking pixel, creative file, and analytics container—always.',
                icon: Lock,
                accent: '#087CCB',
              },
              {
                title: 'Senior Practitioners Only',
                desc: 'No junior coordinators or outsourced contractors. Managed directly by certified directors.',
                icon: Award,
                accent: '#FF7900',
              },
              {
                title: 'Live Attribution Dashboards',
                desc: '24/7 access to live Looker Studio dashboards tracking every rupee spent and returned.',
                icon: Activity,
                accent: '#00BCEB',
              },
              {
                title: 'Category Exclusivity',
                desc: 'We never represent direct local competitors simultaneously—we protect your territory.',
                icon: ShieldCheck,
                accent: '#071B70',
              },
            ].map((charter) => {
              const Icon = charter.icon;
              return (
                <div key={charter.title} className="card-tactile p-5 space-y-3 bg-white">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${charter.accent}12`, color: charter.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#071B70]">{charter.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{charter.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INTERACTIVE FAQ ACCORDION
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-[#F7F9FC] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-8">
            <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Questions &amp; Direct Answers</span>
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.question}
                  className="card-tactile rounded-2xl bg-white overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#071B70]">
                      {item.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#071B70] text-white' : 'text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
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
          FINAL ENGAGEMENT BANNER (LIGHT PORCELAIN FEATURE CARD)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-white via-[#F7F9FC] to-[#EDF4FC] p-8 sm:p-12 border border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_20px_48px_-16px_rgba(7,27,112,0.12)] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:20px_20px] opacity-30 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
                  Direct Access • Zero Middlemen
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-[#071B70] tracking-tight">
                  Stop Guessing Your <span className="text-[#087CCB]">Growth Numbers.</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Let&apos;s build an audited marketing system that transforms digital attention into compounding monthly revenue.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href="#top"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="btn-primary group"
                >
                  <span>Start Your Strategy Review</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`https://wa.me/918280788689?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
