'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Target,
  Eye,
  Sparkles,
  CheckCircle,
  Compass,
  Cpu,
  ShieldCheck,
  Award,
  Users,
  Quote,
  Check,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { AGENCY_TEAM } from '@/lib/agency-data';

const TIMELINE = [
  {
    year: '2021',
    chapter: 'The Genesis',
    title: 'A Rejection of Traditional Agency Bloat',
    desc: 'Founded in Bhubaneswar by senior digital practitioners who refused to accept the broken agency model: massive retainer fees, junior account managers, and vanity metrics that never reflected in client bank deposits.',
    stat: 'First 10 D2C Brands',
    takeaway: 'Zero junior handoffs. Every campaign managed by senior founders.',
  },
  {
    year: '2022',
    chapter: 'The Testing Lab',
    title: 'The Algorithmic Creative Matrix',
    desc: 'Pioneered custom high-velocity creative testing matrices across Google Ads and Meta Ads, scaling regional retail and e-commerce clients to multi-crore annual runs with disciplined unit economics.',
    stat: '₹5Cr+ Revenue Generated',
    takeaway: 'Creativity without financial purpose is just expensive art.',
  },
  {
    year: '2023',
    chapter: 'Technical Hegemony',
    title: 'Next.js & Digital Engineering Mastery',
    desc: 'Expanded into modern headless web development and technical SEO, replacing slow WordPress stacks with sub-second Next.js e-commerce architectures to multiply ad conversion rates.',
    stat: '99+ Lighthouse Speeds',
    takeaway: 'Speed is the ultimate conversion multiplier.',
  },
  {
    year: '2024',
    chapter: 'National Expansion',
    title: '75+ Category Leaders Nationwide',
    desc: 'Crossed 75+ active brand partnerships across Eastern, Northern, and Western India, expanding across luxury lifestyle, healthcare, hospitality, and residential infrastructure.',
    stat: '3.8X Average ROAS',
    takeaway: 'Category exclusivity. We never represent direct local rivals.',
  },
  {
    year: '2026',
    chapter: 'The New Standard',
    title: 'Enterprise Growth & First-Party Attribution',
    desc: 'Leading the post-cookie revolution with proprietary server-side Meta CAPI setups and Google Enhanced Conversions, delivering audited compounding growth for market leaders.',
    stat: 'Audited Real Growth',
    takeaway: 'Complete client ownership of all data, pixels, and accounts.',
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Strategy Before Execution',
    desc: 'We never spend a single rupee on ads or launch a campaign without first auditing unit economics, buyer psychology, and competitive whitespace.',
    icon: Compass,
    accent: '#087CCB',
  },
  {
    num: '02',
    title: 'Creativity With Commercial Purpose',
    desc: 'Design is not cosmetic decoration. Every graphic, hook, and layout is engineered to command attention, overcome objections, and drive action.',
    icon: Sparkles,
    accent: '#FF7900',
  },
  {
    num: '03',
    title: 'Radical Attribution Transparency',
    desc: 'No vanity metrics or disguised reporting. We measure success on actual bank deposits, qualified sales leads, and audited customer acquisition costs.',
    icon: ShieldCheck,
    accent: '#00BCEB',
  },
  {
    num: '04',
    title: 'Senior Practitioners Only',
    desc: 'Your account is directed and executed by senior growth strategists with over a decade of domain expertise. We never hand off work to junior interns.',
    icon: Users,
    accent: '#071B70',
  },
  {
    num: '05',
    title: 'First-Party Tracking Fidelity',
    desc: 'We implement server-side tracking pipelines that bypass third-party cookie restrictions, providing clean data signals back to bidding algorithms.',
    icon: Cpu,
    accent: '#FFC400',
  },
  {
    num: '06',
    title: 'Skin in the Game Retainers',
    desc: 'We reject 12-month lock-in contracts. Our 98.4% client retention rate is earned every 30 days through audited performance and continuous optimization.',
    icon: Award,
    accent: '#087CCB',
  },
];

export default function AboutPage() {
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    milestoneRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveTimelineIdx(idx);
            }
          });
        },
        {
          rootMargin: '-35% 0px -45% 0px',
          threshold: 0.1,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const progressPercent = ((activeTimelineIdx + 1) / TIMELINE.length) * 100;

  return (
    <div className="flex flex-col w-full overflow-hidden bg-white">
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1 — ABOUT HERO (ASYMMETRIC EDITORIAL + STUDIO PHOTO)
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-24 bg-gradient-to-b from-[#F7F9FC] to-white border-b border-slate-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#00BCEB]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-2xs font-mono-tag text-[11px] font-semibold uppercase tracking-widest text-[#087CCB]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#087CCB]" />
                  Inside NovaSpark
                </span>
              </ScrollReveal>

              <ScrollReveal delay={80}>
                <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[3.75rem] text-[#071B70] tracking-tight leading-[1.05]">
                  Built on Ideas. <br />
                  <span className="text-[#087CCB]">Driven by Growth.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={140}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  NovaSpark was born out of frustration with the traditional agency model. We replaced vanity metrics, junior account handoffs, and disconnected tactics with an integrated revenue engine trusted by ambitious businesses nationwide.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="grid grid-cols-3 gap-5 pt-4 border-t border-slate-200 max-w-lg">
                  <div>
                    <div className="font-display font-black text-2xl text-[#071B70]">3.8X</div>
                    <div className="text-xs text-slate-500 mt-0.5">Average Client ROAS</div>
                  </div>
                  <div>
                    <div className="font-display font-black text-2xl text-[#087CCB]">₹25Cr+</div>
                    <div className="text-xs text-slate-500 mt-0.5">Client Revenue Lift</div>
                  </div>
                  <div>
                    <div className="font-display font-black text-2xl text-emerald-600">98.4%</div>
                    <div className="text-xs text-slate-500 mt-0.5">Client Retention</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal delay={160} direction="left" className="w-full">
                <div className="relative w-full aspect-4/3 card-tactile p-2.5 bg-white">
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                    <Image
                      src="/images/hero_studio.jpg"
                      alt="NovaSpark Growth Studio"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 620px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B70]/45 via-transparent to-transparent" />
                  </div>
                  {/* Floating Glass Studio Pill */}
                  <div className="absolute -bottom-4 left-6 right-6 sm:right-auto sm:w-auto bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EDF5FD] text-[#087CCB] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#071B70]">100+ Brands Scaled Since 2021</div>
                      <div className="text-[11px] text-slate-500">Senior-led strategy, creative &amp; engineering</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2 — THE ORIGIN STORY & VISUAL SYSTEM COMPARISON
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
                The Origin Story
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#071B70] tracking-tight leading-tight">
                Why We Rejected The Traditional Agency Model.
              </h2>

              <div className="card-tactile p-6 border-l-4 border-l-[#FFC400] space-y-3">
                <Quote className="w-6 h-6 text-[#087CCB]/50" />
                <p className="text-sm sm:text-base italic text-slate-700 leading-relaxed">
                  &ldquo;Most agencies treat client ad budgets like play money, hiding behind impressions and click-through rates. We treat every rupee of client capital as if our own firm&apos;s survival depended on the return.&rdquo;
                </p>
                <div className="text-xs font-mono-tag font-bold uppercase tracking-wider text-slate-500">
                  — Founding Thesis, NovaSpark 2021
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4 text-slate-600 leading-relaxed text-base">
                <p>
                  <strong className="text-[#071B70]">&ldquo;Your Business, Our Strategy&rdquo;</strong> is not a slogan—it is the operating philosophy governing every campaign we run. Traditional agencies are broken: designers work in isolation without understanding CAC, while media buyers run ads without understanding conversion architecture.
                </p>
                <p>
                  At NovaSpark, we united these disciplines into one accountable system. From scaling regional luxury lifestyle brands like <em>Medallion House</em> into nationwide multi-crore enterprises to helping multi-store retailers capture local Google 3-Pack dominance, we turn marketing into your most dependable growth asset.
                </p>
              </div>

              {/* Visual Agency Architecture Graphic */}
              <div className="card-tactile p-5 sm:p-6 bg-gradient-to-br from-[#F7F9FC] to-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80 mb-4">
                  <span className="font-mono-tag text-[11px] font-bold uppercase tracking-wider text-[#071B70]">
                    The Unified Revenue System
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full w-fit">
                    Zero Silos • Full Attribution
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                  <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 text-center space-y-1 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-[#FFF8E1] text-[#FF7900] flex items-center justify-center mx-auto">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-bold text-[#071B70]">Creative &amp; Hooks</div>
                    <div className="text-[11px] text-slate-500">Scroll-stopping intent</div>
                  </div>

                  <div className="rounded-xl bg-[#071B70] text-white p-3.5 text-center space-y-1 shadow-md relative">
                    <div className="w-8 h-8 rounded-lg bg-white/15 text-[#00BCEB] flex items-center justify-center mx-auto">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-bold">Strategy + Tech Core</div>
                    <div className="text-[11px] text-slate-300">CAPI, CRO &amp; Unit Economics</div>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 text-center space-y-1 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <Target className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-bold text-[#071B70]">Audited Revenue</div>
                    <div className="text-[11px] text-slate-500">3.8X Average ROAS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3 — MISSION & STRATEGIC VISION (WITH BESPOKE GRAPHICS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
              Agency North Star
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#071B70] tracking-tight">
              Our Mission &amp; Strategic Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-tactile p-8 sm:p-10 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB]" />
              {/* Decorative Target Orbit Graphic */}
              <svg
                className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 text-[#087CCB]/10"
                viewBox="0 0 160 160"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="80" cy="80" r="48" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="80" cy="80" r="24" fill="currentColor" fillOpacity="0.25" />
              </svg>

              <div className="space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#EDF5FD] border border-[#087CCB]/20 flex items-center justify-center text-[#071B70]">
                  <Target className="w-6 h-6 text-[#087CCB]" />
                </div>
                <span className="font-mono-tag text-xs font-bold uppercase tracking-wider text-[#087CCB] block">
                  Our Core Mission
                </span>
                <h3 className="font-display font-extrabold text-2xl text-[#071B70] leading-snug">
                  To transform latent brand potential into measurable, compounding market dominance.
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  We demystify digital marketing through technical engineering precision, transparent first-party attribution, and bold creative storytelling that consistently drives net top-line revenue.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#071B70] relative z-10">
                <CheckCircle className="w-4 h-4 text-[#087CCB]" />
                <span>Disciplined Execution Across Every Campaign</span>
              </div>
            </div>

            <div className="card-tactile p-8 sm:p-10 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#FFC400] via-[#FF7900] to-[#087CCB]" />
              {/* Decorative Horizon Trajectory Graphic */}
              <svg
                className="pointer-events-none absolute -top-4 -right-4 w-48 h-44 text-[#FF7900]/15"
                viewBox="0 0 180 140"
                fill="none"
                aria-hidden="true"
              >
                <path d="M10 120 Q 70 110, 110 65 T 170 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M10 132 Q 80 125, 125 85 T 175 45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="170" cy="20" r="5" fill="currentColor" />
              </svg>

              <div className="space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#FFF8E1] border border-[#FFC400]/40 flex items-center justify-center text-[#071B70]">
                  <Eye className="w-6 h-6 text-[#FF7900]" />
                </div>
                <span className="font-mono-tag text-xs font-bold uppercase tracking-wider text-[#FF7900] block">
                  Our Strategic Vision
                </span>
                <h3 className="font-display font-extrabold text-2xl text-[#071B70] leading-snug">
                  To be the gold standard in intelligent, creative performance marketing across India.
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Where engineering, human psychology, and artistic excellence merge into future-proof growth systems that thrive through algorithm shifts and rising ad costs.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#071B70] relative z-10">
                <CheckCircle className="w-4 h-4 text-[#FF7900]" />
                <span>Future-Proof Marketing Intelligence Systems</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4 — THE GROWTH EQUATION (WITH MICRO-GRAPHICS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#071B70] tracking-tight">
              Creativity + Technology + Strategy = Performance.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Four interconnected forces operating as one compounding growth engine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 'creativity',
                title: 'Creativity',
                tag: 'The Hook',
                desc: 'Captivating visual storytelling, emotional resonance, and bold messaging that breaks through ad fatigue.',
                color: 'text-[#FF7900]',
                bgTint: 'bg-[#FFF8E1]',
                details: 'High-velocity video hooks, scroll-stopping UGC assets, and editorial brand design.',
                graphic: (
                  <svg className="w-full h-14 text-[#FF7900]" viewBox="0 0 200 50" fill="none" aria-hidden="true">
                    <path d="M5 35 C 35 10, 55 45, 90 20 S 145 5, 195 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="90" cy="20" r="3.5" fill="currentColor" />
                    <circle cx="195" cy="25" r="3.5" fill="currentColor" />
                  </svg>
                ),
              },
              {
                id: 'technology',
                title: 'Technology',
                tag: 'The Engine',
                desc: 'Ultra-fast Next.js web platforms, server-side tracking, and automated CRM funnels that never leak leads.',
                color: 'text-[#087CCB]',
                bgTint: 'bg-[#EDF5FD]',
                details: 'Sub-second page speeds (99+ PageSpeed), Meta CAPI pipelines, and automated lead routing.',
                graphic: (
                  <svg className="w-full h-14 text-[#087CCB]" viewBox="0 0 200 50" fill="none" aria-hidden="true">
                    <line x1="20" y1="25" x2="180" y2="25" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                    <rect x="20" y="15" width="24" height="20" rx="5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="88" y="12" width="24" height="26" rx="5" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="156" y="15" width="24" height="20" rx="5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                ),
              },
              {
                id: 'strategy',
                title: 'Strategy',
                tag: 'The Blueprint',
                desc: 'In-depth market research, customer journey mapping, and conversion optimization backed by unit economics.',
                color: 'text-[#071B70]',
                bgTint: 'bg-slate-100',
                details: 'Competitor whitespace teardowns, unit economics audits, and CAC reduction roadmaps.',
                graphic: (
                  <svg className="w-full h-14 text-[#071B70]" viewBox="0 0 200 50" fill="none" aria-hidden="true">
                    <circle cx="40" cy="25" r="14" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
                    <circle cx="40" cy="25" r="6" fill="currentColor" />
                    <path d="M58 25 H 130 L 145 14 H 180" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="180" cy="14" r="3.5" fill="#087CCB" />
                  </svg>
                ),
              },
              {
                id: 'performance',
                title: 'Performance',
                tag: 'The Proof',
                desc: 'Relentless experimentation, data-driven decisions, and measurable revenue growth tracked to the rupee.',
                color: 'text-emerald-600',
                bgTint: 'bg-emerald-50',
                details: '3.8X average client ROAS, ₹25Cr+ revenue lift, and live attribution dashboards.',
                graphic: (
                  <svg className="w-full h-14 text-emerald-600" viewBox="0 0 200 50" fill="none" aria-hidden="true">
                    <rect x="20" y="32" width="16" height="12" rx="3" fill="currentColor" fillOpacity="0.25" />
                    <rect x="48" y="26" width="16" height="18" rx="3" fill="currentColor" fillOpacity="0.4" />
                    <rect x="76" y="20" width="16" height="24" rx="3" fill="currentColor" fillOpacity="0.55" />
                    <rect x="104" y="12" width="16" height="32" rx="3" fill="currentColor" fillOpacity="0.75" />
                    <rect x="132" y="6" width="16" height="38" rx="3" fill="currentColor" />
                    <path d="M16 30 L 148 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                ),
              },
            ].map((pillar) => (
              <div
                key={pillar.id}
                className="card-tactile p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`rounded-xl ${pillar.bgTint} px-3 py-2 border border-slate-200/50`}>
                    {pillar.graphic}
                  </div>
                  <span className="font-mono-tag text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    {pillar.tag}
                  </span>
                  <h3 className={`font-display font-black text-2xl ${pillar.color}`}>{pillar.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                  {pillar.details}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 5 — SCROLL-DRIVEN EVOLUTION TIMELINE (LIGHT & MODERN)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Progress & Compounding Chart */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
                  The Evolution Timeline
                </span>
                <h2 className="font-display font-black text-3xl sm:text-5xl text-[#071B70] tracking-tight">
                  Five Years of Compounding Growth.
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  From our first 10 boutique partnerships to managing multi-crore national campaigns.
                </p>
              </div>

              <div className="card-tactile p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tag text-xs font-bold uppercase tracking-wider text-[#087CCB]">
                    {TIMELINE[activeTimelineIdx].chapter}
                  </span>
                  <span className="font-mono-tag text-xs font-bold text-[#071B70] bg-[#FFC400]/25 px-3 py-1 rounded-full">
                    {TIMELINE[activeTimelineIdx].stat}
                  </span>
                </div>
                <div className="font-display font-black text-5xl text-[#071B70]">
                  {TIMELINE[activeTimelineIdx].year}
                </div>

                {/* Compounding Growth Curve Graphic */}
                <div className="rounded-xl bg-[#F7F9FC] border border-slate-200/80 p-3">
                  <svg className="w-full h-16" viewBox="0 0 260 60" fill="none" aria-hidden="true">
                    <path
                      d="M10 52 C 70 50, 120 42, 175 26 C 210 16, 235 10, 250 6"
                      stroke="#CBD5E1"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 52 C 70 50, 120 42, 175 26 C 210 16, 235 10, 250 6"
                      stroke="#087CCB"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="280"
                      strokeDashoffset={280 - (280 * progressPercent) / 100}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-xs font-mono-tag text-slate-500">
                    <span>Timeline Progress</span>
                    <span className="font-bold text-[#071B70]">{activeTimelineIdx + 1} / {TIMELINE.length}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB] transition-all duration-500 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Scroll-Driven Vertical Timeline */}
            <div className="lg:col-span-7 relative pl-8 sm:pl-12">
              <div className="absolute left-3 sm:left-4 top-4 bottom-4 w-[2px] bg-slate-200">
                <div
                  className="w-full bg-[#087CCB] transition-all duration-500 ease-out"
                  style={{ height: `${progressPercent}%` }}
                />
              </div>

              <div className="space-y-8">
                {TIMELINE.map((step, idx) => {
                  const isActive = activeTimelineIdx === idx;
                  return (
                    <div
                      key={step.year}
                      ref={(el) => {
                        milestoneRefs.current[idx] = el;
                      }}
                      onClick={() => setActiveTimelineIdx(idx)}
                      className={`relative cursor-pointer transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-[1.01]' : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`absolute -left-8 sm:-left-12 top-6 w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          isActive
                            ? 'bg-[#071B70] border-[#00BCEB] text-white scale-110 shadow-md'
                            : 'bg-white border-slate-300 text-slate-400'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current" />
                      </div>

                      <div
                        className={`card-tactile p-6 sm:p-8 space-y-3 transition-all ${
                          isActive ? 'border-[#087CCB] shadow-lg' : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display font-black text-2xl text-[#087CCB]">
                            {step.year}
                          </span>
                          <span className="font-mono-tag text-xs font-semibold text-slate-500">
                            {step.stat}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-[#071B70]">
                          {step.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                        <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-[#071B70]">
                          <Check className="w-3.5 h-3.5 text-[#087CCB]" />
                          <span>{step.takeaway}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 6 — WORKING PRINCIPLES
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
              Working Principles
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#071B70] tracking-tight">
              Six Principles That Guide Every Decision.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.num} className="card-tactile p-7 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${p.accent}15`, color: p.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tag font-bold text-slate-300 text-base">{p.num}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071B70]">{p.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 7 — LEADERSHIP TEAM
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
              Leadership
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#071B70] tracking-tight">
              Meet The Leadership Team.
            </h2>
            <p className="text-slate-600 text-base">
              Senior practitioners with verified domain experience. No junior delegates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {AGENCY_TEAM.map((member) => (
              <div key={member.name} className="card-tactile overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative aspect-4/3 w-full bg-slate-100">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-display font-bold text-xl text-[#071B70]">{member.name}</h3>
                    <div className="text-xs font-mono-tag font-semibold text-[#087CCB] uppercase tracking-wider">
                      {member.role}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">{member.bio}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
                  {member.dept}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 8 — PRE-FOOTER CTA (LIGHT PORCELAIN FEATURE CARD)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-white via-[#F7F9FC] to-[#EDF4FC] p-8 sm:p-12 lg:p-16 border border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_24px_54px_-16px_rgba(7,27,112,0.14)] overflow-hidden">
            {/* Subtle architectural graphics */}
            <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:20px_20px] opacity-30 pointer-events-none" />
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#00BCEB]/10 blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
                  Your Growth Journey
                </span>
                <h2 className="font-display font-black text-3xl sm:text-5xl text-[#071B70] tracking-tight leading-tight">
                  Let&apos;s Create Something <span className="text-[#087CCB]">Enduring Together.</span>
                </h2>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Ready to partner with an agency that treats your revenue with the same urgency and strategic rigor as you do?
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link href="/contact" className="btn-primary group">
                  <span>Work With Us</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/case-studies" className="btn-secondary">
                  <span>Explore Verified Work</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
