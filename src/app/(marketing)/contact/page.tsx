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
    <div className="flex flex-col w-full overflow-x-hidden bg-white">
      {/* ═══════════════════════════════════════════════════════════
          HERO NARRATIVE: THE TURNING POINT
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-6 pb-8 sm:pt-9 sm:pb-14 lg:pt-12 lg:pb-16 bg-hero-mesh overflow-hidden border-b border-slate-200/80">
        <div className="absolute inset-0 bg-grid-subtle opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#087CCB] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#087CCB]" />
                </span>
                <span className="font-mono-tag text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#071B70]">
                  Start a Conversation
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.5rem] text-[#071B70] tracking-tight leading-[1.06]">
                Let&apos;s Talk About{' '}
                <span className="bg-linear-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB] bg-clip-text text-transparent block sm:inline">
                  Your Next Big Move.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                No junior account managers. No generic pitch decks. Tell us your revenue ambitions and where you want your brand to be in 90 days.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={260} className="pt-1">
              <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-2xl sm:rounded-full bg-white border border-slate-200 shadow-xs text-[11px] sm:text-xs text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <strong className="text-[#071B70]">IST:</strong> 09:30 AM – 07:00 PM
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="text-[#087CCB] font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  Response &lt; 2h
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="font-medium">100% Mutual NDA</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MAIN INTERACTIVE CONSULTATION ENGINE (SINGLE-SCREEN FIT)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-4 lg:py-6 bg-white relative">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          {/* Consultation Mode Switcher */}
          <div className="max-w-xl mx-auto mb-3 sm:mb-4">
            <div className="p-1 rounded-xl bg-[#F7F9FC] border border-slate-200/90 flex items-center justify-between gap-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveTab('proposal')}
                className={`flex-1 py-1.5 px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                  activeTab === 'proposal'
                    ? 'bg-[#071B70] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/80'
                }`}
              >
                <Sliders className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>Proposal</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('audit')}
                className={`flex-1 py-1.5 px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                  activeTab === 'audit'
                    ? 'bg-[#071B70] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/80'
                }`}
              >
                <Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>Competitor Audit</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('fastcall')}
                className={`flex-1 py-1.5 px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                  activeTab === 'fastcall'
                    ? 'bg-[#071B70] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/80'
                }`}
              >
                <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>Quick Call</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Left: Unified Architecture Card with Clean Client Photo & Direct Channels */}
            <div className="lg:col-span-5 flex">
              <div className="card-tactile w-full h-full flex flex-col p-3.5 sm:p-5 bg-white">
                {/* Clean Compact Visual Frame */}
                <div className="relative h-28 sm:h-36 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shrink-0 mb-2.5 sm:mb-3">
                  <Image
                    src="/images/contact_happy_client.jpg"
                    alt="Client reviewing growth blueprint with NovaSpark strategist"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                  />
                </div>

                {/* Card Header */}
                <div className="pb-2 mb-2 sm:pb-2.5 sm:mb-2.5 border-b border-slate-100 space-y-0.5">
                  <span className="inline-flex items-center gap-1.5 font-mono-tag text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-[#087CCB]">
                    {activeTab === 'proposal' && (
                      <>
                        <Briefcase className="w-3 h-3 text-[#087CCB]" />
                        <span>Full-Funnel Growth Architecture</span>
                      </>
                    )}
                    {activeTab === 'audit' && (
                      <>
                        <Activity className="w-3 h-3 text-[#087CCB]" />
                        <span>Whitespace &amp; Vulnerability Audit</span>
                      </>
                    )}
                    {activeTab === 'fastcall' && (
                      <>
                        <Calendar className="w-3 h-3 text-[#087CCB]" />
                        <span>1-on-1 Senior Discovery Sprint</span>
                      </>
                    )}
                  </span>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-[#071B70] leading-snug">
                    {activeTab === 'proposal' && 'Design Your Custom 90-Day Blueprint'}
                    {activeTab === 'audit' && 'Expose Where Competitors Steal Share'}
                    {activeTab === 'fastcall' && 'Private 1-on-1 Roadmap Workshop'}
                  </h2>
                </div>

                {/* Card Body */}
                <div className="flex-1 flex flex-col justify-between gap-2 sm:gap-2.5">
                  <div className="space-y-2 sm:space-y-2.5">
                    {/* Compact Live Scope Summary */}
                    <div className="rounded-xl bg-[#F7F9FC] border border-slate-200/80 p-2 sm:p-2.5 space-y-1 tabular-nums">
                      <div className="flex items-center justify-between pb-1 border-b border-slate-200/70">
                        <span className="font-mono-tag text-[9px] sm:text-[10px] uppercase tracking-wider text-[#087CCB] font-bold">
                          Live Consultation Scope
                        </span>
                        <span className="text-[9px] sm:text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-1.5 sm:px-2 py-0.5 rounded-full">
                          Response &lt; 2 hrs
                        </span>
                      </div>
                      <div className="space-y-0.5 sm:space-y-1 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-500">Practice:</span>
                          <strong className="text-[#071B70] font-semibold truncate max-w-[190px]">{formData.service}</strong>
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

                    {/* Direct Contact Channels (2-column compact) */}
                    <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                      <a
                        href="mailto:novasparkdmagency@gmail.com"
                        className="p-1.5 sm:p-2 rounded-lg border border-slate-100 bg-[#FAFBFD] hover:border-[#087CCB]/30 flex items-center gap-2 group min-w-0 transition-colors"
                      >
                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-[#EDF5FD] text-[#087CCB] flex items-center justify-center shrink-0 group-hover:bg-[#071B70] group-hover:text-white transition-colors">
                          <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[8px] sm:text-[9px] font-mono-tag uppercase tracking-wider text-slate-400">Email</div>
                          <div className="font-semibold text-[10px] sm:text-[11px] text-[#071B70] truncate">
                            novasparkdmagency@gmail.com
                          </div>
                        </div>
                      </a>

                      <a
                        href="tel:+918280788689"
                        className="p-1.5 sm:p-2 rounded-lg border border-slate-100 bg-[#FAFBFD] hover:border-[#087CCB]/30 flex items-center gap-2 group min-w-0 transition-colors"
                      >
                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-[#EDF5FD] text-[#087CCB] flex items-center justify-center shrink-0 group-hover:bg-[#071B70] group-hover:text-white transition-colors">
                          <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[8px] sm:text-[9px] font-mono-tag uppercase tracking-wider text-slate-400">Phone</div>
                          <div className="font-semibold text-[10px] sm:text-[11px] text-[#071B70] truncate">
                            +91 82807 88689
                          </div>
                        </div>
                      </a>
                    </div>

                    <div className="px-2.5 py-1.5 rounded-lg border border-slate-100 bg-[#FAFBFD] flex items-center gap-2">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF7900] shrink-0" />
                      <span className="text-[10px] sm:text-[11px] font-medium text-[#071B70] truncate">
                        Bhubaneswar, 751015, Odisha, India
                      </span>
                    </div>
                  </div>

                  {/* Bottom Executive WhatsApp CTA */}
                  <div className="mt-auto pt-1 space-y-1.5">
                    <a
                      href={`https://wa.me/918280788689?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-10 sm:h-11 px-4 rounded-xl bg-[#0F172A] hover:bg-[#071B70] text-white text-xs sm:text-sm font-bold tracking-wide border border-slate-800 shadow-[0_10px_24px_-6px_rgba(15,23,42,0.3)] hover:shadow-[0_14px_28px_-6px_rgba(7,27,112,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap group"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                        <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.42-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4.01.57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.13.07.75-.18 1.45z" />
                        </svg>
                      </span>
                      <span>Chat Directly on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </a>
                    <p className="text-center text-[10px] sm:text-[11px] text-slate-400 font-normal leading-none h-4 flex items-center justify-center">
                      Direct strategist line • Mon–Sat, 9:30 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Compact Single-Screen Interactive Form (Mobile + Desktop) */}
            <div className="lg:col-span-7 flex">
              <div className="card-tactile w-full h-full flex flex-col p-3.5 sm:p-5 relative overflow-hidden bg-white">
                <div className="mb-2.5 sm:mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-2 sm:pb-2.5">
                  <div className="min-w-0">
                    <span className="font-mono-tag text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-[#087CCB] block">
                      {activeTab === 'proposal' && 'Growth Scope Definition'}
                      {activeTab === 'audit' && 'Competitor Intelligence Input'}
                      {activeTab === 'fastcall' && 'Discovery Sprint Scheduling'}
                    </span>
                    <h3 className="font-display font-extrabold text-base sm:text-xl text-[#071B70] truncate">
                      {activeTab === 'proposal' && 'Initiate Your Growth Consultation'}
                      {activeTab === 'audit' && 'Request Your Free Competitor Audit'}
                      {activeTab === 'fastcall' && 'Book a 1-on-1 Roadmap Briefing'}
                    </h3>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-[#087CCB] bg-[#EDF5FD] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shrink-0">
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

                  <div className="flex-1 flex flex-col space-y-2 sm:space-y-2.5">
                    {/* Mobile: 2 inputs/row (3 crisp rows) | Desktop: 3 inputs/row (2 rows) */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Business Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 82807 88689"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Company / Brand
                        </label>
                        <input
                          type="text"
                          placeholder="Medallion House"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Website URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://brand.com"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          {activeTab === 'audit' ? (
                            <span className="text-[#071B70]">Competitor URL *</span>
                          ) : (
                            'Top Competitor'
                          )}
                        </label>
                        <input
                          type="text"
                          placeholder="competitor.com"
                          value={formData.competitor}
                          onChange={(e) => setFormData({ ...formData, competitor: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all"
                        />
                      </div>
                    </div>

                    {/* Capability & Budget (2 columns on both mobile and desktop) */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Primary Capability <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
                        >
                          {SERVICES_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
                          Monthly Budget Tier
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full h-8 sm:h-9 px-2 sm:px-3 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all cursor-pointer"
                        >
                          {BUDGET_OPTIONS.map((tier) => (
                            <option key={tier} value={tier}>
                              {tier}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Kickoff Timeline Segmented Pills */}
                    <div>
                      <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-1">
                        Desired Kickoff Timeline
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
                        {TIMELINE_OPTIONS.map((tl) => {
                          const shortLabel = tl.split('(')[0].trim();
                          const isSelected = formData.timeline === tl;
                          return (
                            <button
                              key={tl}
                              type="button"
                              onClick={() => setFormData({ ...formData, timeline: tl })}
                              className={`h-8 sm:h-9 px-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold border transition-all cursor-pointer truncate ${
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

                    {/* Project Details Message */}
                    <div className="flex-1 flex flex-col">
                      <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-700 mb-0.5 sm:mb-1">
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
                            ? 'e.g. Our Meta Ads CAC rose 40% while our competitor dominates Google...'
                            : activeTab === 'fastcall'
                            ? 'e.g. Evaluate Google PMax vs Meta Ads ROAS for our catalog...'
                            : 'Share your audience, revenue, and 90-day goals...'
                        }
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="flex-1 min-h-[54px] sm:min-h-[72px] w-full px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-[#F8FAFC] border border-slate-200/90 text-slate-900 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CCB]/20 focus:border-[#087CCB] transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="mt-auto pt-1 space-y-1.5">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-10 sm:h-11 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-[#071B70] to-[#087CCB] hover:from-[#087CCB] hover:to-[#071B70] text-white text-xs sm:text-sm font-bold tracking-wide shadow-[0_10px_24px_-6px_rgba(7,27,112,0.38)] hover:shadow-[0_14px_28px_-6px_rgba(8,124,203,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 whitespace-nowrap"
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
                          <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[10px] sm:text-[11px] text-slate-400 font-normal leading-none h-4 flex items-center justify-center">
                      Protected by strict mutual NDA • Direct review by directors
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE 48-HOUR NARRATIVE (VISUAL SPRINT PIPELINE + SVG GRAPHICS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F7F9FC] border-y border-slate-200/90 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-9">
            <div className="space-y-1.5 max-w-2xl">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                <span>48-Hour Onboarding Process</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                What Happens After You Inquire.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
              No 3-week corporate sales pitch cycle. Here is how your engagement unfolds from submission to strategy briefing.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Connecting Timeline Rail Behind Cards */}
            <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-slate-200/80 z-0 pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 relative z-10">
              {/* Step 01: Senior Director Intake */}
              <div className="card-tactile p-4 sm:p-5 bg-white flex flex-col justify-between space-y-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDF5FD] text-[#087CCB] border border-[#087CCB]/20 text-[10.5px] font-mono-tag font-bold uppercase">
                      Hour 0 – 2
                    </span>
                    <span className="text-xs font-mono-tag font-bold text-slate-300 tabular-nums">01</span>
                  </div>

                  {/* Bespoke Vector Graphic: Pixel & Category Exclusivity Scan */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-2.5">
                    <svg viewBox="0 0 220 82" className="w-full h-20 select-none" fill="none" aria-hidden="true">
                      <rect x="6" y="8" width="208" height="66" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                      <circle cx="24" cy="26" r="5" fill="#22C55E" fillOpacity="0.18" />
                      <circle cx="24" cy="26" r="2.5" fill="#22C55E" />
                      <text x="35" y="29" fill="#071B70" fontSize="9" fontWeight="800" fontFamily="system-ui, sans-serif">
                        Pixel &amp; Speed Check
                      </text>
                      <rect x="158" y="19" width="46" height="14" rx="7" fill="#ECFDF5" />
                      <text x="181" y="28.5" textAnchor="middle" fill="#15803D" fontSize="7.5" fontWeight="800" fontFamily="monospace">
                        PASSED
                      </text>
                      <rect x="18" y="42" width="184" height="6" rx="3" fill="#E2E8F0" />
                      <rect x="18" y="42" width="142" height="6" rx="3" fill="#087CCB" />
                      <circle cx="24" cy="60" r="2.5" fill="#087CCB" />
                      <text x="33" y="62.5" fill="#64748B" fontSize="8" fontWeight="600" fontFamily="monospace">
                        Category Lock: Clear
                      </text>
                    </svg>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#071B70]">
                      Senior Director Intake
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      Personally reviewed by lead strategists. We verify tracking pixels, site speed, and category exclusivity.
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  <span>Immediate Response</span>
                </div>
              </div>

              {/* Step 02: Forensic Competitor Audit */}
              <div className="card-tactile p-4 sm:p-5 bg-white flex flex-col justify-between space-y-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDF5FD] text-[#087CCB] border border-[#087CCB]/20 text-[10.5px] font-mono-tag font-bold uppercase">
                      Hour 2 – 12
                    </span>
                    <span className="text-xs font-mono-tag font-bold text-slate-300 tabular-nums">02</span>
                  </div>

                  {/* Bespoke Vector Graphic: Competitive Gap Bars */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-2.5">
                    <svg viewBox="0 0 220 82" className="w-full h-20 select-none" fill="none" aria-hidden="true">
                      <rect x="6" y="8" width="208" height="66" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                      <text x="18" y="25" fill="#64748B" fontSize="8" fontWeight="700" fontFamily="monospace">
                        AD SHARE &amp; KEYWORD GAP
                      </text>
                      {/* Bars */}
                      <rect x="20" y="48" width="14" height="18" rx="3" fill="#CBD5E1" />
                      <rect x="40" y="39" width="14" height="27" rx="3" fill="#94A3B8" />
                      <rect x="60" y="32" width="14" height="34" rx="3" fill="#087CCB" className="animate-bar-pulse" />
                      <rect x="80" y="26" width="14" height="40" rx="3" fill="#00BCEB" className="animate-bar-pulse" style={{ animationDelay: '0.3s' }} />
                      <rect x="100" y="21" width="14" height="45" rx="3" fill="#FFC400" className="animate-bar-pulse" style={{ animationDelay: '0.6s' }} />
                      {/* Diagnostic Callout */}
                      <rect x="130" y="34" width="74" height="30" rx="8" fill="#071B70" />
                      <text x="167" y="48" textAnchor="middle" fill="#FFC400" fontSize="9.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        3 Leaks Found
                      </text>
                      <text x="167" y="59" textAnchor="middle" fill="#00BCEB" fontSize="7.2" fontWeight="700" fontFamily="monospace">
                        BENCHMARKED
                      </text>
                    </svg>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#071B70]">
                      Forensic Competitor Audit
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      Our intelligence team audits competitor keywords, ad creatives, and landing funnels to spot leakage.
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  <span>Data Diagnostics</span>
                </div>
              </div>

              {/* Step 03: Custom 90-Day Blueprint */}
              <div className="card-tactile p-4 sm:p-5 bg-white flex flex-col justify-between space-y-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDF5FD] text-[#087CCB] border border-[#087CCB]/20 text-[10.5px] font-mono-tag font-bold uppercase">
                      Hour 24
                    </span>
                    <span className="text-xs font-mono-tag font-bold text-slate-300 tabular-nums">03</span>
                  </div>

                  {/* Bespoke Vector Graphic: 90-Day Growth Trajectory Curve */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-2.5">
                    <svg viewBox="0 0 220 82" className="w-full h-20 select-none" fill="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="obBlueprintFill" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#087CCB" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#087CCB" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <rect x="6" y="8" width="208" height="66" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                      <text x="18" y="23" fill="#071B70" fontSize="8.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        90-Day ROAS Model
                      </text>
                      <text x="202" y="23" textAnchor="end" fill="#087CCB" fontSize="8" fontWeight="800" fontFamily="monospace">
                        M1 → M3
                      </text>
                      <path d="M18 64 L18 57 C62 56, 98 44, 134 39 C168 34, 186 28, 202 26 L202 64 Z" fill="url(#obBlueprintFill)" />
                      <path
                        d="M18 57 C62 56, 98 44, 134 39 C168 34, 186 28, 202 26"
                        stroke="#087CCB"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <circle r="3.5" fill="#FFC400" stroke="#071B70" strokeWidth="1.4">
                        <animateMotion
                          dur="2.8s"
                          repeatCount="indefinite"
                          path="M18 57 C62 56, 98 44, 134 39 C168 34, 186 28, 202 26"
                        />
                      </circle>
                    </svg>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#071B70]">
                      Custom 90-Day Blueprint
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      Findings synthesized into a bespoke growth model with projected ROAS, CAC targets, and budget split.
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  <span>Tailored Model</span>
                </div>
              </div>

              {/* Step 04: Strategy Briefing Session */}
              <div className="card-tactile p-4 sm:p-5 bg-white flex flex-col justify-between space-y-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#071B70] text-[#FFC400] text-[10.5px] font-mono-tag font-bold uppercase">
                      Hour 48
                    </span>
                    <span className="text-xs font-mono-tag font-bold text-slate-300 tabular-nums">04</span>
                  </div>

                  {/* Bespoke Vector Graphic: Live 1-on-1 Screen-Share Session */}
                  <div className="rounded-xl bg-[#071B70] border border-[#071B70] p-2.5">
                    <svg viewBox="0 0 220 82" className="w-full h-20 select-none" fill="none" aria-hidden="true">
                      <rect x="6" y="8" width="208" height="66" rx="10" fill="#041046" stroke="#1E3A8A" strokeWidth="1" />
                      <circle cx="20" cy="21" r="3" fill="#FF5F57" />
                      <circle cx="30" cy="21" r="3" fill="#FEBC2E" />
                      <circle cx="40" cy="21" r="3" fill="#28C840" />
                      <rect x="148" y="15" width="54" height="12" rx="6" fill="#22C55E" fillOpacity="0.2" />
                      <circle cx="157" cy="21" r="2.2" fill="#4ADE80" />
                      <text x="164" y="23.5" fill="#4ADE80" fontSize="7" fontWeight="800" fontFamily="monospace">
                        30m LIVE
                      </text>
                      <rect x="18" y="34" width="112" height="30" rx="6" fill="#FFFFFF" fillOpacity="0.08" />
                      <text x="27" y="47" fill="#FFC400" fontSize="8" fontWeight="800" fontFamily="monospace">
                        GROWTH ROADMAP
                      </text>
                      <text x="27" y="58" fill="#CBD5E1" fontSize="7.5" fontWeight="600" fontFamily="system-ui, sans-serif">
                        Director Walkthrough
                      </text>
                      <circle cx="166" cy="49" r="13" fill="#087CCB" />
                      <text x="166" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="monospace">
                        1:1
                      </text>
                    </svg>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#071B70]">
                      Strategy Briefing Session
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      A candid 30-minute private screen-share with our directors. Zero pressure—pure actionable insight.
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  <span>Zero Obligation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE NOVASPARK CLIENT CHARTER: 4 CORE PROMISES
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="space-y-1.5">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                <span>Our Agency Philosophy</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                The NovaSpark Client Charter
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
              Four foundational commitments governing every client partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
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
                <div key={charter.title} className="card-tactile p-4 sm:p-5 space-y-2.5 bg-white">
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${charter.accent}12`, color: charter.accent }}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#071B70]">{charter.title}</h3>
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
      <section className="py-8 sm:py-12 lg:py-16 bg-[#F7F9FC] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-1.5 mb-6 sm:mb-8">
            <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Questions &amp; Direct Answers</span>
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.question}
                  className={`rounded-xl sm:rounded-2xl border bg-white px-4 py-3 sm:px-5 sm:py-3.5 transition-colors ${
                    isOpen ? 'border-[#087CCB]/50 shadow-sm' : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer group"
                  >
                    <span
                      className={`font-display font-bold text-xs sm:text-base transition-colors ${
                        isOpen ? 'text-[#087CCB]' : 'text-[#071B70] group-hover:text-[#087CCB]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#071B70] text-white'
                          : 'bg-[#F7F9FC] border border-slate-200 text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 pt-2.5' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden pr-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FINAL ENGAGEMENT BANNER (DARK ROYAL NAVY)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#030A2E] text-white p-7 sm:p-11 lg:p-14 overflow-hidden border border-white/10 shadow-[0_32px_72px_-18px_rgba(7,27,112,0.5)]">
            <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
            <div className="absolute -top-28 right-1/4 w-[380px] h-[380px] bg-[#00BCEB]/18 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 left-12 w-[260px] h-[260px] bg-[#FFC400]/12 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono-tag text-[10px] sm:text-[11px] uppercase tracking-widest text-[#00BCEB] bg-white/[0.08] px-3.5 py-1.5 rounded-full border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-[#FFC400]" />
                  <span>Direct Access • Zero Middlemen</span>
                </div>
                <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.08]">
                  Stop Guessing Your Growth Numbers.
                </h2>
                <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                  Let&apos;s build an audited marketing system that transforms digital attention into compounding monthly revenue.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href="#top"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="btn-gold group justify-center"
                >
                  <span>Start Your Strategy Review</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`https://wa.me/918280788689?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[3.125rem] px-7 py-3 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.14] text-white font-display text-sm font-semibold transition-colors"
                >
                  <span>Instant WhatsApp Chat</span>
                  <ArrowRight className="w-4 h-4 text-[#00BCEB]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
