'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Quote,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { AGENCY_CASE_STUDIES } from '@/lib/agency-data';

const CATEGORIES = [
  'All Projects',
  'Google Ads',
  'SEO',
  'Local SEO',
  'Meta Ads',
  'Website Development',
];

const SPOTLIGHT_STORIES = [
  {
    client: 'Medallion House',
    industry: 'Luxury Home Decor & Lifestyle',
    heroMetric: '+240% Revenue',
    roas: '4.2X Blended ROAS',
    before: {
      budget: 'Ad Spend Without a Plan',
      friction: 'Meta ads had gone stale at 1.8X ROAS. Campaigns targeted everyone the same way, and many shoppers dropped off at the mobile checkout.',
    },
    after: {
      growth: '+240% Verified Scale',
      outcome: 'We moved budget into Google Search and Performance Max, built product bundles that raised order value, and lifted blended ROAS to 4.2X.',
    },
    quote: 'NovaSpark transformed our artisanal luxury decor brand from modest monthly ad spend into a multi-crore national business.',
    author: 'Rohan Verma, Co-Founder',
    image: '/images/Medallion house.jpg',
    slug: 'medallion-house',
  },
  {
    client: 'Ekatraa',
    industry: 'Sustainable Living & Organic D2C',
    heroMetric: '180+ #1 Rankings',
    roas: '54% Organic Revenue',
    before: {
      budget: 'Invisible on Google',
      friction: "Ekatraa didn't rank for any of the searches its customers were making, so almost every booking depended on paid ads.",
    },
    after: {
      growth: '+380% Organic Traffic',
      outcome: "We fixed the site's technical SEO and built content around what event planners search for. Organic traffic grew 380%, and qualified leads grew 410%.",
    },
    quote: 'Dominating 180+ commercial keywords on Google changed our entire profit margin. Organic search now generates 54% of total revenue.',
    author: 'Ananya Mohapatra, Founder',
    image: '/images/Ekatraa.jpg',
    slug: 'ekatraa-retail',
  },
  {
    client: 'Weekend Bhraman',
    industry: 'Experiential Tourism & Hospitality',
    heroMetric: '3,200+ Bookings',
    roas: '-48% Cost Per Booking',
    before: {
      budget: 'Costly Bookings in Peak Season',
      friction: "Tour ads cost more each season, and people who showed interest weren't followed up with, so many never booked.",
    },
    after: {
      growth: '+215% Peak Bookings',
      outcome: 'We tested short video ads, set up Meta CAPI tracking and retargeted interested travellers until they booked. Cost per booking fell by 48%.',
    },
    quote: 'NovaSpark’s video creative testing matrix cut our booking acquisition cost in half and delivered over 3,200 tour bookings.',
    author: 'Prateek Mishra, Director',
    image: '/images/Weekend Bhraman Tour Planner.jpg',
    slug: 'weekend-bhraman',
  },
];

export default function CaseStudiesPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [activeSpotlightIdx, setActiveSpotlightIdx] = useState(0);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? AGENCY_CASE_STUDIES
      : AGENCY_CASE_STUDIES.filter((p) => p.category === activeCategory);

  const currentSpotlight = SPOTLIGHT_STORIES[activeSpotlightIdx];

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-white">
      {/* ═══════════════════════════════════════════════════════════
          HERO & AUDITED TELEMETRY BAR
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-14 bg-hero-mesh border-b border-slate-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#087CCB] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#087CCB]" />
                </span>
                <span className="font-mono-tag text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#071B70]">
                  Client results
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.5rem] text-[#071B70] tracking-tight leading-[1.06]">
                Real Work.{' '}
                <span className="bg-linear-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB] bg-clip-text text-transparent block sm:inline">
                  Meaningful Growth.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                See how the right plan, strong creative, and fast, well-tracked websites helped growing brands across India add revenue they can measure.
              </p>
            </ScrollReveal>

            {/* Unified Horizontal Telemetry Bar */}
            <ScrollReveal delay={200} className="pt-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl bg-white/95 border border-slate-200/90 shadow-[0_14px_34px_-14px_rgba(7,27,112,0.12)] divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 tabular-nums overflow-hidden">
                <div className="p-4 sm:py-5 text-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-[#071B70]">+240%</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">Average Revenue Lift</div>
                </div>
                <div className="p-4 sm:py-5 text-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-[#087CCB]">3.8X</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">Average Client ROAS</div>
                </div>
                <div className="p-4 sm:py-5 text-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-[#071B70]">180+</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">#1 Google Rankings</div>
                </div>
                <div className="p-4 sm:py-5 text-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-emerald-600">100%</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">Verified Real Data</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BEFORE VS AFTER CLIENT TRANSFORMATION SPOTLIGHT
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 bg-[#F7F9FC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                Before vs. after
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#071B70] tracking-tight">
                What Changed When They Worked With Us.
              </h2>
            </div>

            {/* Clean Pill Switcher */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs self-start md:self-auto">
              {SPOTLIGHT_STORIES.map((s, idx) => (
                <button
                  key={s.client}
                  type="button"
                  onClick={() => setActiveSpotlightIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeSpotlightIdx === idx
                      ? 'bg-[#071B70] text-[#FFC400] shadow-xs'
                      : 'text-slate-600 hover:text-[#071B70] hover:bg-slate-50'
                  }`}
                >
                  {s.client}
                </button>
              ))}
            </div>
          </div>

          <div className="card-tactile p-5 sm:p-8 lg:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Column: Side-by-side Before & After + Quote */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tag text-[11px] font-bold text-[#087CCB] uppercase tracking-wider">
                      {currentSpotlight.industry}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071B70] mt-0.5">
                      {currentSpotlight.client}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 tabular-nums">
                    <span className="px-3 py-1 rounded-full bg-[#071B70] text-[#FFC400] font-mono-tag text-xs font-bold">
                      {currentSpotlight.heroMetric}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#EDF5FD] text-[#087CCB] border border-[#087CCB]/20 font-mono-tag text-xs font-bold">
                      {currentSpotlight.roas}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  {/* Before */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Before NovaSpark
                      </span>
                    </div>
                    <div className="font-display font-bold text-sm text-[#071B70]">
                      {currentSpotlight.before.budget}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {currentSpotlight.before.friction}
                    </p>
                  </div>

                  {/* After */}
                  <div className="relative p-4 sm:p-5 rounded-2xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white border border-[#00BCEB]/30 space-y-2 shadow-[0_14px_30px_-10px_rgba(7,27,112,0.4)] overflow-hidden">
                    <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
                    <div className="relative z-10 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FFC400] shrink-0" />
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-[#00BCEB]">
                        After NovaSpark
                      </span>
                    </div>
                    <div className="relative z-10 font-display font-bold text-sm text-[#FFC400]">
                      {currentSpotlight.after.growth}
                    </div>
                    <p className="relative z-10 text-xs text-slate-200 leading-relaxed">
                      {currentSpotlight.after.outcome}
                    </p>
                  </div>
                </div>

                {/* Founder Quote */}
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex items-start gap-3">
                  <Quote className="w-5 h-5 text-[#087CCB] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      &ldquo;{currentSpotlight.quote}&rdquo;
                    </p>
                    <div className="text-[11px] font-bold text-[#071B70] mt-1">
                      — {currentSpotlight.author}
                    </div>
                  </div>
                </div>

                <div>
                  <Link
                    href={`/case-studies/${currentSpotlight.slug}`}
                    className="btn-primary group"
                  >
                    <span>Read the Full Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Clean Unobstructed Architectural Photo Bezel */}
              <div className="lg:col-span-5">
                <Link
                  href={`/case-studies/${currentSpotlight.slug}`}
                  className="block rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_20px_44px_-14px_rgba(7,27,112,0.14)] group overflow-hidden"
                >
                  <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-slate-100">
                    <Image
                      src={currentSpotlight.image}
                      alt={currentSpotlight.client}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 480px"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ALL CASE STUDIES DIRECTORY (CLEAN GRID, ZERO IMAGE OVERLAYS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                Verified Client Audits
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Case Studies ({filteredProjects.length})
              </h2>
            </div>

            {/* Category Filter Ribbon */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                const count =
                  cat === 'All Projects'
                    ? AGENCY_CASE_STUDIES.length
                    : AGENCY_CASE_STUDIES.filter((p) => p.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 border ${
                      isActive
                        ? 'bg-[#071B70] text-white border-[#071B70] shadow-xs'
                        : 'bg-[#F8FAFC] text-slate-600 border-slate-200/90 hover:bg-white hover:border-[#087CCB]/50 hover:text-[#071B70]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`font-mono-tag text-[10px] font-bold ${
                        isActive ? 'text-[#FFC400]' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredProjects.map((project, idx) => {
              const isLeadFeatured = activeCategory === 'All Projects' && idx === 0;

              if (isLeadFeatured) {
                return (
                  <ScrollReveal key={project.slug} className="md:col-span-2">
                    <div className="card-tactile p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center group">
                      <Link
                        href={`/case-studies/${project.slug}`}
                        className="lg:col-span-6 relative aspect-16/10 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 block"
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 620px"
                        />
                      </Link>

                      <div className="lg:col-span-6 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#071B70] text-[#FFC400]">
                            {project.category}
                          </span>
                          <span className="font-mono-tag text-[11px] uppercase tracking-wider text-[#087CCB] font-semibold">
                            {project.industry}
                          </span>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                            {project.client}
                          </div>
                          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#071B70] group-hover:text-[#087CCB] transition-colors leading-snug">
                            <Link href={`/case-studies/${project.slug}`}>{project.title}</Link>
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                            {project.summary}
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 tabular-nums">
                          {project.metrics.map((m) => (
                            <div key={m.label}>
                              <div className="font-display font-black text-base sm:text-xl text-[#071B70]">
                                {m.value}
                              </div>
                              <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 leading-tight">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap gap-1.5">
                            {project.deliverables.slice(0, 3).map((d) => (
                              <span
                                key={d}
                                className="text-[10px] font-semibold bg-white px-2.5 py-1 rounded-full border border-slate-200 text-slate-600"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/case-studies/${project.slug}`}
                            className="btn-primary group/btn"
                          >
                            <span>Read the Case Study</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              }

              return (
                <ScrollReveal key={project.slug} delay={idx * 60}>
                  <div className="card-tactile p-4 sm:p-5 flex flex-col justify-between h-full group space-y-4">
                    <div className="space-y-3.5">
                      <Link
                        href={`/case-studies/${project.slug}`}
                        className="relative aspect-16/10 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 block"
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 580px"
                        />
                      </Link>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EDF5FD] text-[#087CCB] border border-[#087CCB]/20">
                            {project.category}
                          </span>
                          <span className="font-mono-tag text-[10.5px] uppercase tracking-wider text-slate-400 font-semibold truncate">
                            {project.industry}
                          </span>
                        </div>

                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider pt-0.5">
                          {project.client}
                        </div>

                        <h3 className="font-display font-bold text-lg sm:text-xl text-[#071B70] group-hover:text-[#087CCB] transition-colors leading-snug">
                          <Link href={`/case-studies/${project.slug}`}>{project.title}</Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 tabular-nums">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="text-center">
                            <div className="font-display font-extrabold text-sm sm:text-base text-[#071B70]">
                              {m.value}
                            </div>
                            <div className="text-[9.5px] text-slate-500 font-medium truncate mt-0.5">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5 min-w-0">
                          {project.deliverables.slice(0, 2).map((d) => (
                            <span
                              key={d}
                              className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded-full border border-slate-200 text-slate-500 truncate"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/case-studies/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B70] hover:text-[#087CCB] shrink-0 group/link"
                        >
                          <span>Read the Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BOTTOM EXECUTIVE CTA (DARK ROYAL NAVY)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#030A2E] text-white p-7 sm:p-11 lg:p-14 overflow-hidden border border-white/10 shadow-[0_32px_72px_-18px_rgba(7,27,112,0.5)]">
            <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
            <div className="absolute -top-28 right-1/4 w-[380px] h-[380px] bg-[#00BCEB]/18 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 left-12 w-[260px] h-[260px] bg-[#FFC400]/12 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono-tag text-[10px] sm:text-[11px] uppercase tracking-widest text-[#00BCEB] bg-white/[0.08] px-3.5 py-1.5 rounded-full border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-[#FFC400]" />
                  <span>Your turn to grow</span>
                </div>
                <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.08]">
                  Want Results Like These?
                </h2>
                <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                  Tell us what&apos;s holding your growth back. We&apos;ll audit your marketing channels and give you a clear revenue plan, with no obligation to sign.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link href="/contact" className="btn-gold group justify-center">
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/918280788689?text=Hello%20NovaSpark%2C%20I%20would%20like%20to%20discuss%20growth%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[3.125rem] px-7 py-3 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.14] text-white font-display text-sm font-semibold transition-colors"
                >
                  <span>Chat on WhatsApp</span>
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
