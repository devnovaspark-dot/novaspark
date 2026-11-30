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
      <section className="pt-8 pb-16 lg:pt-12 lg:pb-24 bg-gradient-to-b from-[#F7F9FC] to-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal>
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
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
                <div className="relative w-full aspect-4/3 card-tactile p-2 bg-white overflow-hidden">
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                    <Image
                      src="/images/hero_studio.jpg"
                      alt="NovaSpark Growth Studio"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 620px"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2 — THE ORIGIN STORY & PULL-QUOTE
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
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

            <div className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed text-base sm:text-lg">
              <p>
                <strong className="text-[#071B70]">&ldquo;Your Business, Our Strategy&rdquo;</strong> is not a slogan—it is the operating philosophy governing every campaign we run. Traditional agencies are broken: designers work in isolation without understanding CAC, while media buyers run ads without understanding conversion architecture.
              </p>
              <p>
                At NovaSpark, we united these disciplines into one accountable system. Before deploying a single rupee, we audit unit economics, customer lifetime value, and competitor whitespace.
              </p>
              <p>
                From scaling regional luxury lifestyle brands like <em>Medallion House</em> into nationwide multi-crore enterprises to helping multi-store retailers capture local Google 3-Pack dominance, our mission is clear: turn marketing into your most dependable growth asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3 — MISSION & STRATEGIC VISION (CLEAN LIGHT CARDS)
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
            <div className="card-tactile p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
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
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#071B70]">
                <CheckCircle className="w-4 h-4 text-[#087CCB]" />
                <span>Disciplined Execution Across Every Campaign</span>
              </div>
            </div>

            <div className="card-tactile p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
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
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#071B70]">
                <CheckCircle className="w-4 h-4 text-[#FF7900]" />
                <span>Future-Proof Marketing Intelligence Systems</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4 — THE GROWTH EQUATION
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
                details: 'High-velocity video hooks, scroll-stopping UGC assets, and editorial brand design.',
              },
              {
                id: 'technology',
                title: 'Technology',
                tag: 'The Engine',
                desc: 'Ultra-fast Next.js web platforms, server-side tracking, and automated CRM funnels that never leak leads.',
                color: 'text-[#087CCB]',
                details: 'Sub-second page speeds (99+ PageSpeed), Meta CAPI pipelines, and automated lead routing.',
              },
              {
                id: 'strategy',
                title: 'Strategy',
                tag: 'The Blueprint',
                desc: 'In-depth market research, customer journey mapping, and conversion optimization backed by unit economics.',
                color: 'text-[#071B70]',
                details: 'Competitor whitespace teardowns, unit economics audits, and CAC reduction roadmaps.',
              },
              {
                id: 'performance',
                title: 'Performance',
                tag: 'The Proof',
                desc: 'Relentless experimentation, data-driven decisions, and measurable revenue growth tracked to the rupee.',
                color: 'text-emerald-600',
                details: '3.8X average client ROAS, ₹25Cr+ revenue lift, and live attribution dashboards.',
              },
            ].map((pillar) => (
              <div
                key={pillar.id}
                className="card-tactile p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="font-mono-tag text-[11px] font-bold uppercase tracking-wider text-slate-400">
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
            {/* Left Sticky Progress & Active Year Summary */}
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
                <div className="space-y-2 pt-2">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
