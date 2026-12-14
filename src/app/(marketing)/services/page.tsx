'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Search,
  Zap,
  BarChart3,
  Globe,
  Share2,
  FileText,
  MapPin,
  Calculator,
  TrendingUp,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

interface UnifiedService {
  num: string;
  id: string;
  title: string;
  category: string;
  channels: string;
  tagline: string;
  problem: string;
  solution: string;
  deliverables: string[];
  businessValue: string;
  metric: string;
  metricLabel: string;
  image: string;
  icon: typeof Zap;
  accent: string;
}

const UNIFIED_SERVICES: UnifiedService[] = [
  {
    num: '01',
    id: 'performance-marketing',
    title: 'Performance Marketing',
    category: 'Paid Search • Paid Social • B2B',
    channels: 'Google Ads • Meta Ads • LinkedIn Ads',
    tagline:
      'Paid ads on Google, Meta and other platforms, tracked with your own customer data. You lower the cost of each sale and put more money behind what works.',
    problem:
      'Wasted ad spend on low-intent queries, creative fatigue, and broken browser-pixel tracking that hides which campaigns actually produce paying customers.',
    solution:
      'We pair high-intent Google Search & Performance Max with Meta Conversions API (CAPI) and server-side tracking, feeding real purchase revenue directly back into bidding algorithms.',
    deliverables: [
      'Google Search, Shopping & Performance Max Architecture',
      'Full-Funnel Meta Ads (Prospecting, Retargeting & DPA)',
      'LinkedIn B2B Account-Based Lead Generation',
      'Meta CAPI & Google Enhanced Conversions Server Tracking',
      'Weekly Creative Hook Testing & Negative Keyword Hygiene',
      'Live Looker Studio ROAS, CPA & MER Dashboards',
    ],
    businessValue:
      'Predictable customer acquisition with lower cost per sale and clear visibility into what every rupee of ad spend returns.',
    metric: '3.8X – 4.8X ROAS',
    metricLabel: 'Verified Portfolio Return',
    image: '/images/dashboard_hero.jpg',
    icon: Zap,
    accent: '#087CCB',
  },
  {
    num: '02',
    id: 'seo-aeo-geo',
    title: 'SEO, AEO & GEO',
    category: 'Search • Answer Engine • Generative Engine',
    channels: 'Google Search • AI Overviews • ChatGPT • Perplexity',
    tagline:
      'Rank on Google and get named in AI answers on Google AI Overviews, ChatGPT and Perplexity. AEO and GEO mean shaping your content so AI tools quote your brand.',
    problem:
      'Paid clicks get costlier every quarter while competitors capture organic buyers—and modern buyers increasingly ask AI answer engines before ever clicking a website.',
    solution:
      'We engineer technical SEO foundations, semantic topic clusters, high-authority digital PR, and structured entity schema so both Google and generative answer engines cite your brand first.',
    deliverables: [
      'Full Technical SEO & Core Web Vitals Architecture Audit',
      'High-Intent Commercial Keyword & Gap Intelligence',
      'Answer Engine (AEO) & Generative Engine (GEO) Content Structuring',
      'Rich Product, FAQ & Organization Schema Automation',
      'Digital PR & Tier-1 Authority Backlink Acquisition',
      'Search Share-of-Voice & Citation Tracking Reports',
    ],
    businessValue:
      'Compounding organic demand across search engines and AI platforms without paying for every click.',
    metric: '+180% Organic Lift',
    metricLabel: 'Non-Branded Search Growth',
    image: '/images/team_office.jpg',
    icon: Search,
    accent: '#071B70',
  },
  {
    num: '03',
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    category: 'Short-Form Video • Community • DM Funnels',
    channels: 'Instagram Reels • YouTube Shorts • Creator UGC',
    tagline:
      'Build an audience that buys. Reels, creator collaborations and Instagram DM funnels turn followers into real enquiries.',
    problem:
      'Posting generic templates with zero engagement, disconnected brand voice, and follower counts that never translate into pipeline or store visits.',
    solution:
      'High-tempo vertical video production, creator seeding, editorial grid design, and automated Instagram DM conversion flows built around buyer intent.',
    deliverables: [
      'Brand Voice, Visual Grid & Monthly Content Calendars',
      'Short-Form Video Scripting & Production (Reels & Shorts)',
      'Creator & Micro-Influencer Campaign Management',
      'Automated Instagram DM & WhatsApp Enquiry Funnels',
      'High-Engagement Carousels & Product Storytelling',
      'Active Community Nurture & Retention Loops',
    ],
    businessValue:
      'Stronger brand recall, lower paid acquisition costs through organic proof, and direct enquiry volume from social.',
    metric: '+410% Reach',
    metricLabel: 'Organic & Short-Form Lift',
    image: '/images/work_fashion.jpg',
    icon: Share2,
    accent: '#FF7900',
  },
  {
    num: '04',
    id: 'content-marketing',
    title: 'Content Marketing',
    category: 'Buyer Enablement • Authority • BOFU',
    channels: 'Blogs • Buying Guides • Comparison Pages • Whitepapers',
    tagline:
      "Blogs, buying guides, comparison pages and whitepapers that answer your buyers' questions and keep bringing in leads long after they go live.",
    problem:
      'Shallow, generic articles that fail to rank, fail to persuade skeptical B2B or high-ticket buyers, and leave sales teams answering the same objections manually.',
    solution:
      'Bottom-of-funnel editorial assets, comparison hubs, case study narratives, and email nurture sequences engineered to educate buyers and close deals faster.',
    deliverables: [
      'Bottom-of-Funnel (BOFU) Comparison & Alternative Pages',
      'Deep-Dive Buying Guides & Industry Whitepapers',
      'Customer Proof Case Studies & Sales Enablement Decks',
      'Topic Pillar & Internal Linking Architecture',
      'Automated Email & Newsletter Nurture Sequences',
      'Conversion Copywriting for High-Ticket Offers',
    ],
    businessValue:
      'Shorter sales cycles, higher inbound lead quality, and evergreen content assets that generate pipeline month after month.',
    metric: '3.2X Pipeline',
    metricLabel: 'Inbound Lead Velocity',
    image: '/images/hero_studio.jpg',
    icon: FileText,
    accent: '#087CCB',
  },
  {
    num: '05',
    id: 'web-design-development',
    title: 'Web Design & Development',
    category: 'Next.js Engineering • Figma UI/UX • CRO',
    channels: 'Figma • Next.js 15 • React • Headless CMS',
    tagline:
      'Websites that load in under a second, designed in Figma and built around one job: turning visitors into enquiries.',
    problem:
      'Slow, template-heavy WordPress sites that frustrate mobile visitors, fail Core Web Vitals, and waste paid ad clicks on low-converting pages.',
    solution:
      'Bespoke UI/UX design systems in Figma paired with sub-second Next.js engineering, clean CRM lead routing, and conversion-tested landing page architecture.',
    deliverables: [
      'Custom UI/UX Design Systems & Interactive Prototypes in Figma',
      'Sub-Second Next.js & React Frontend Engineering',
      'High-Converting Dedicated Ad Landing Pages & CRO',
      'CRM, WhatsApp, Payment & Analytics API Integrations',
      'Mobile-First Responsive & Accessible Architecture',
      '99+ Google Lighthouse & Core Web Vitals Optimization',
    ],
    businessValue:
      'Immediate brand authority, lower bounce rates, cheaper ad CPCs via higher Quality Scores, and 2X–3X higher conversion rates.',
    metric: '99+ Core Vitals',
    metricLabel: '<0.9s Load Speed SLA',
    image: '/images/work_realestate.jpg',
    icon: Globe,
    accent: '#00BCEB',
  },
  {
    num: '06',
    id: 'amazon-marketing-ppc',
    title: 'Amazon Marketing & PPC',
    category: 'Marketplace Growth • DSP • Storefronts',
    channels: 'Sponsored Products • Brands • DSP • A+ Content',
    tagline:
      'Amazon ads run with smart bidding, plus A+ content and storefronts that help your listings win the sale. ACOS is the share of sales you spend on ads, so lower is better.',
    problem:
      'Runaway ACoS eating marketplace margins, weak organic BSR velocity, unoptimized product listings, and competitors stealing Buy Box share.',
    solution:
      'Algorithmic keyword harvesting, tight Sponsored Products & DSP campaign segmentation, and high-converting A+ Content & Brand Storefronts.',
    deliverables: [
      'Sponsored Products, Brands & Display Campaign Architecture',
      'Algorithmic Bid Harvesting & Negative ASIN Isolation',
      'Amazon DSP Programmatic Retargeting & Conquesting',
      'A+ Content Modules & Custom Brand Storefront Design',
      'Catalog SEO, Title/Bullet Copy & Backend Search Terms',
      'TACoS, Buy Box & Inventory-Aware Spend Governance',
    ],
    businessValue:
      'Lower ACoS, higher organic Best Seller Rank (BSR), and defensible marketplace profitability.',
    metric: '-32% ACoS',
    metricLabel: 'Ad Cost Compression',
    image: '/images/work_restaurant.jpg',
    icon: TrendingUp,
    accent: '#FF7900',
  },
  {
    num: '07',
    id: 'local-seo',
    title: 'Local SEO & Google Maps',
    category: 'Hyper-Local 3-Pack • Multi-Store Footfall',
    channels: 'Google Business Profile • Maps 3-Pack • Reviews',
    tagline:
      'Own the Google Maps Top 3 for nearby high-intent searches, so more local shoppers find your store, call ahead, and walk in.',
    problem:
      'Local buyers searching nearby find older competitor listings instead, while inconsistent business citations and sparse reviews suppress map visibility.',
    solution:
      'Multi-location Google Business Profile optimization, standardized local citations, geo-tagged updates, and automated QR/WhatsApp review velocity systems.',
    deliverables: [
      'Google Business Profile Full Audit & Category Optimization',
      'Local 3-Pack Ranking & Proximity Signal Engineering',
      'Consistent NAP Citation Cleanup Across 60+ Directories',
      'Automated Post-Visit Customer Review Funnels',
      'Geo-Targeted Store & Neighborhood Landing Pages',
      'Direction Requests, Call Tracking & Footfall Reporting',
    ],
    businessValue:
      'Immediate increases in phone calls, Google Maps direction clicks, and high-intent store walk-ins.',
    metric: '+74% Footfall',
    metricLabel: 'Local Store Visits & Calls',
    image: '/images/Sri Pandurangan Divine Fresh.png',
    icon: MapPin,
    accent: '#087CCB',
  },
  {
    num: '08',
    id: 'branding-creative',
    title: 'Branding & Creative Design',
    category: 'Identity Systems • Direct-Response Art Direction',
    channels: 'Brand Identity • Ad Creative Kits • Packaging',
    tagline:
      'Distinctive visual identities and conversion-focused ad creative systems that command premium positioning and outperform template ads.',
    problem:
      'Looking indistinguishable from competitors, fragmented visual assets across channels, and creative that collects likes without driving sales.',
    solution:
      'Complete brand identity systems paired with direct-response creative kits tested weekly against cost per lead and cost per acquisition.',
    deliverables: [
      'Brand Positioning, Visual Identity & Typography Guidelines',
      'Static & Motion Ad Creative Master Kits (Meta, Google, LinkedIn)',
      'Pitch Decks, Sales Collateral & Product Art Direction',
      'High-Converting E-Commerce Packaging & Visual Merchandising',
      'Social Media Grid Systems & Creator Brief Templates',
      'Creative Performance Audits & Hook Iteration Matrix',
    ],
    businessValue:
      'Stronger pricing power, instant market trust, and higher click-through and conversion rates across every paid and organic channel.',
    metric: '100% Bespoke',
    metricLabel: 'Conversion-Tested Creative',
    image: '/images/work_ecommerce.jpg',
    icon: Sparkles,
    accent: '#071B70',
  },
];

const ROI_TIERS: Record<string, { leads: string; roas: string; time: string; boost: string }> = {
  'Performance Marketing': {
    leads: '240–480+ / mo',
    roas: '3.8X – 4.8X ROAS',
    time: '7–14 Days',
    boost: 'First-Party CAPI Sync',
  },
  'SEO, AEO & GEO': {
    leads: '180–350+ / mo',
    roas: '4.2X Organic LTV',
    time: '60–90 Days',
    boost: '+180% Organic Lift',
  },
  'Web Design & Development': {
    leads: '2.4X Conv. Rate',
    roas: '99+ Core Vitals',
    time: '3–5 Weeks',
    boost: '<0.9s Load Speed',
  },
  'Amazon Marketing & PPC': {
    leads: '-32% ACoS',
    roas: 'Higher Organic BSR',
    time: '14–21 Days',
    boost: 'A+ Storefront CRO',
  },
  'Local SEO & Google Maps': {
    leads: '450+ Directions/mo',
    roas: 'Top-3 Maps Pack',
    time: '14–30 Days',
    boost: '+74% Store Walk-Ins',
  },
};

export default function ServicesPage() {
  const [selectedServiceId, setSelectedServiceId] = useState(UNIFIED_SERVICES[0].id);
  const [activeChannelForSim, setActiveChannelForSim] = useState('Performance Marketing');
  const [spendTier, setSpendTier] = useState('₹1,00,000 – ₹2,50,000 / mo');

  const activeService =
    UNIFIED_SERVICES.find((s) => s.id === selectedServiceId) || UNIFIED_SERVICES[0];
  const ActiveIcon = activeService.icon;
  const simData = ROI_TIERS[activeChannelForSim] || ROI_TIERS['Performance Marketing'];

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-white text-[#111827]">
      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION + ALL-IN-ONE CAPABILITY INDEX
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-8 pb-14 lg:pt-12 lg:pb-18 bg-hero-mesh border-b border-slate-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#087CCB]" />
                  <span className="font-mono-tag text-[10.5px] font-semibold uppercase tracking-widest text-[#071B70]">
                    Full-Stack Capabilities • Everything On One Page
                  </span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={80}>
                <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.4rem] text-[#071B70] tracking-tight leading-[1.06]">
                  Six Core Services.{' '}
                  <span className="text-[#087CCB]">One Team Running Everything.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={140}>
                <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Explore everything NovaSpark provides in one place—paid acquisition, search &amp; AI visibility, social reels, buyer content, sub-second websites, Amazon PPC, local maps, and creative direction.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link href="/contact" className="btn-primary group">
                    <span>Get Your Growth Plan</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a href="#capability-explorer" className="btn-secondary">
                    <span>Explore All 8 Services</span>
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Clean Studio Image (Zero Overlays) */}
            <div className="lg:col-span-6">
              <ScrollReveal delay={120} direction="left" className="w-full">
                <div className="relative w-full aspect-4/3 rounded-3xl border border-slate-200/90 bg-white p-2 shadow-[0_28px_64px_-18px_rgba(7,27,112,0.16)]">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100">
                    <Image
                      src="/images/team_office.jpg"
                      alt="NovaSpark Full-Stack Growth Team"
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 620px"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Quick-Jump Index Strip to Every Service Section on This Page */}
          <ScrollReveal delay={240}>
            <div className="mt-10 sm:mt-12 pt-7 border-t border-slate-200/80">
              <div className="flex items-center justify-between gap-4 mb-3.5">
                <span className="font-mono-tag text-[10.5px] font-bold uppercase tracking-widest text-slate-500">
                  Jump Directly To Any Service Below
                </span>
                <span className="font-mono-tag text-[10.5px] font-bold text-[#087CCB]">
                  8 Integrated Practices
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                {UNIFIED_SERVICES.map((srv) => (
                  <a
                    key={srv.id}
                    href={`#${srv.id}`}
                    className="group rounded-2xl bg-white/90 hover:bg-white border border-slate-200/80 hover:border-[#087CCB]/50 p-3 transition-all shadow-2xs hover:shadow-sm"
                  >
                    <span className="font-mono-tag text-[10px] font-bold text-[#087CCB] block">
                      {srv.num}
                    </span>
                    <span className="text-xs font-bold text-[#071B70] group-hover:text-[#087CCB] block leading-snug mt-0.5 line-clamp-2">
                      {srv.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INTERACTIVE MASTER-DETAIL CAPABILITY EXPLORER
         ═══════════════════════════════════════════════════════════ */}
      <section id="capability-explorer" className="py-12 sm:py-16 lg:py-20 bg-[#F7F9FC] border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                Interactive Service Scope
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Compare Deliverables &amp; Expected Impact.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Select any practice on the left to inspect its exact scope, deliverables, and measured ROI benchmark.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 4 Cols: Clean Tab List */}
            <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-2 space-y-1 shadow-xs">
              {UNIFIED_SERVICES.map((service) => {
                const IconComp = service.icon;
                const isSelected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedServiceId(service.id)}
                    onMouseEnter={() => setSelectedServiceId(service.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-linear-to-r from-[#071B70] to-[#0B2A9E] text-white shadow-sm'
                        : 'text-[#071B70] hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white/15 text-[#FFC400]' : 'bg-[#EDF5FD] text-[#087CCB]'
                        }`}
                      >
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-xs sm:text-sm truncate">
                          {service.title}
                        </div>
                        <div
                          className={`text-[10px] truncate ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {service.channels}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono-tag text-[10px] font-bold shrink-0 tabular-nums ${
                        isSelected ? 'text-[#FFC400]' : 'text-slate-400'
                      }`}
                    >
                      {service.num}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 8 Cols: Active Service Deep Detail Panel */}
            <div className="lg:col-span-8 card-tactile p-5 sm:p-8 space-y-6 bg-white">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#071B70] text-[#FFC400] flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono-tag text-[10.5px] font-bold uppercase tracking-wider text-[#087CCB]">
                      {activeService.category}
                    </span>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#071B70]">
                      {activeService.title}
                    </h3>
                  </div>
                </div>
                <span className="font-mono-tag text-xs font-bold text-[#071B70] bg-[#FFC400]/30 border border-[#FFC400]/50 px-3 py-1 rounded-full tabular-nums">
                  {activeService.metric}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeService.tagline}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    The Problem It Solves
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeService.problem}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#EDF5FD]/70 border border-[#087CCB]/25 space-y-1.5">
                  <div className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-[#087CCB]">
                    How NovaSpark Executes It
                  </div>
                  <p className="text-xs sm:text-sm text-[#071B70] font-medium leading-relaxed">
                    {activeService.solution}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="font-mono-tag text-[10.5px] font-bold uppercase tracking-wider text-[#071B70]">
                  Included Deliverables
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#087CCB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-600 max-w-md">
                  <strong className="text-[#071B70]">Outcome:</strong> {activeService.businessValue}
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                  className="btn-primary group !min-h-[2.75rem] !px-5 !text-xs"
                >
                  <span>Discuss {activeService.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          COMPLETE 8-SERVICE BREAKDOWN (OPEN EDITORIAL CHAPTERS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2 pb-10 border-b border-slate-200">
            <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
              <span className="w-5 h-[2px] bg-[#087CCB]" />
              Complete Capability Directory
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
              Every Discipline We Deliver Under One Roof.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every service connects to the same revenue tracking, so paid ads, SEO, social, content, and web builds reinforce each other.
            </p>
          </div>

          <div className="divide-y divide-slate-200/90">
            {UNIFIED_SERVICES.map((service, index) => {
              const isEven = index % 2 === 0;
              const IconComp = service.icon;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
                >
                  {/* Text Column (7 Cols) */}
                  <div className={`space-y-5 ${isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'}`}>
                    <ScrollReveal>
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-display font-black text-3xl text-[#087CCB]/25 tabular-nums leading-none">
                              {service.num}
                            </span>
                            <span className="font-mono-tag text-[10.5px] font-bold uppercase tracking-widest text-[#087CCB]">
                              {service.category}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1.5 font-mono-tag text-[11px] font-bold text-[#071B70] bg-[#EDF5FD] border border-[#087CCB]/20 px-3 py-1 rounded-full tabular-nums">
                            <IconComp className="w-3.5 h-3.5 text-[#087CCB]" />
                            {service.metric}
                          </span>
                        </div>

                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071B70] tracking-tight">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {service.tagline}
                        </p>
                      </div>
                    </ScrollReveal>

                    <ScrollReveal delay={80}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-xs font-medium text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#087CCB] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </ScrollReveal>

                    <ScrollReveal delay={140}>
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="text-xs text-slate-500 font-mono-tag">
                          <strong className="text-[#071B70]">Channels:</strong> {service.channels}
                        </div>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="btn-primary group !min-h-[2.65rem] !px-5 !text-xs"
                        >
                          <span>Start With {service.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Clean Visual Column (5 Cols — Zero Image Overlays) */}
                  <div className={`${isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'}`}>
                    <ScrollReveal delay={100}>
                      <div className="rounded-3xl border border-slate-200/90 bg-white p-2 shadow-[0_22px_50px_-16px_rgba(7,27,112,0.14)]">
                        <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-slate-100">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 480px"
                          />
                        </div>
                        <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                          <div>
                            <div className="font-mono-tag text-[10px] uppercase tracking-wider text-slate-400">
                              {service.metricLabel}
                            </div>
                            <div className="font-display font-extrabold text-base text-[#071B70]">
                              {service.metric}
                            </div>
                          </div>
                          <span className="font-mono-tag text-[10px] font-bold text-[#087CCB] bg-[#EDF5FD] px-2.5 py-1 rounded-full">
                            Audited KPI
                          </span>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INTERACTIVE GROWTH IMPACT ESTIMATOR
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F7F9FC] border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white p-6 sm:p-10 lg:p-12 shadow-[0_28px_64px_-16px_rgba(7,27,112,0.45)] border border-white/10 overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-35 pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-2 font-mono-tag text-[10.5px] font-bold uppercase tracking-widest text-[#FFC400]">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Channel Benchmark Estimator</span>
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  See What Each Growth Lever Delivers in 90 Days.
                </h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="font-mono-tag text-[10px] uppercase tracking-wider text-slate-300">
                      1. Select Growth Channel
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(ROI_TIERS).map((channel) => (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => setActiveChannelForSim(channel)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            activeChannelForSim === channel
                              ? 'bg-[#FFC400] text-[#071B70] border-[#FFC400] font-bold'
                              : 'bg-white/[0.06] border-white/15 text-slate-200 hover:bg-white/[0.12]'
                          }`}
                        >
                          {channel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono-tag text-[10px] uppercase tracking-wider text-slate-300">
                      2. Monthly Growth Investment Tier
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        '₹1,00,000 – ₹2,50,000 / mo',
                        '₹2,50,000 – ₹5,00,000 / mo',
                        '₹5,00,000+ / mo',
                      ].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSpendTier(tier)}
                          className={`px-3 py-2 rounded-xl text-[11px] font-semibold border transition-all text-left cursor-pointer ${
                            spendTier === tier
                              ? 'bg-[#087CCB] text-white border-[#00BCEB] font-bold'
                              : 'bg-white/[0.06] border-white/15 text-slate-300 hover:bg-white/[0.12]'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-6 space-y-5 backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <span className="font-mono-tag text-[11px] font-bold uppercase tracking-wider text-[#FFC400]">
                      90-Day Benchmark Output
                    </span>
                    <span className="font-mono-tag text-[10px] text-slate-300">
                      {spendTier}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 tabular-nums">
                    <div className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Expected Volume</div>
                      <div className="font-display font-extrabold text-xl sm:text-2xl text-white mt-1">
                        {simData.leads}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Target Return</div>
                      <div className="font-display font-extrabold text-xl sm:text-2xl text-[#00BCEB] mt-1">
                        {simData.roas}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Time to Signal</div>
                      <div className="font-display font-bold text-base text-white mt-1">
                        {simData.time}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Primary Advantage</div>
                      <div className="font-display font-bold text-base text-[#FFC400] mt-1">
                        {simData.boost}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(activeChannelForSim)}`}
                    className="btn-gold group w-full justify-center"
                  >
                    <span>Get Custom Roadmap for {activeChannelForSim}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FINAL CTA BANNER
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-white via-[#F7F9FC] to-[#EDF4FC] p-7 sm:p-12 border border-slate-200/90 shadow-[0_24px_54px_-16px_rgba(7,27,112,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="space-y-3 max-w-2xl">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Ready for Measurable Growth?</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight leading-tight">
                Not Sure Which Channels to Prioritize?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Book a free strategy audit. We&apos;ll inspect your ad accounts, search rankings, and website speed, then show you the exact plan before you spend a rupee.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link href="/contact" className="btn-primary group justify-center">
                <span>Request Free Strategy Audit</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/918280788689"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
