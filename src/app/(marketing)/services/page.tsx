'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  XCircle,
  Sparkles,
  Search,
  Zap,
  Globe,
  Share2,
  FileText,
  MapPin,
  Calculator,
  TrendingUp,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

type ServiceGroup = 'all' | 'acquisition' | 'search' | 'creative';

interface UnifiedService {
  num: string;
  id: string;
  group: Exclude<ServiceGroup, 'all'>;
  shortTitle: string;
  title: string;
  category: string;
  channels: string[];
  tagline: string;
  cardDesc: string;
  problem: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  ctaLabel: string;
  metric: string;
  metricLabel: string;
  cadence: string;
  image: string;
  icon: typeof Zap;
  accent: string;
}

const UNIFIED_SERVICES: UnifiedService[] = [
  {
    num: '01',
    id: 'performance-marketing',
    group: 'acquisition',
    shortTitle: 'Performance Ads',
    title: 'Performance Marketing',
    category: 'Paid Search • Social • B2B',
    channels: ['Google Ads', 'Meta Ads', 'LinkedIn Ads'],
    tagline:
      'Paid ads tracked with your own sales data, so you pay less for each sale and put more money behind the campaigns that work.',
    cardDesc:
      'Google, Meta and LinkedIn ads tracked to real sales, so your budget moves toward the campaigns that pay back.',
    problem:
      'Ad money goes to waste, and broken tracking hides which ads actually bring in sales.',
    solution:
      'We set up Google Performance Max and send sales data straight from your website to Meta (Meta CAPI). Then we tune campaigns every week against real revenue.',
    deliverables: [
      'Google Search & Performance Max',
      'Meta Ads & Catalog Ads',
      'LinkedIn B2B Lead Generation',
      'Sales Tracking From Your Website (CAPI)',
    ],
    outcome:
      'You pay less for each new customer and can trace revenue back to the ad that brought it in.',
    ctaLabel: 'Start Performance Ads',
    metric: '3.8X – 4.8X ROAS',
    metricLabel: 'Verified Return',
    cadence: '7–14 Days to Signal',
    image: '/images/dashboard_hero.jpg',
    icon: Zap,
    accent: '#087CCB',
  },
  {
    num: '02',
    id: 'seo-aeo-geo',
    group: 'search',
    shortTitle: 'SEO, AEO & GEO',
    title: 'SEO, AEO & GEO',
    category: 'Search & AI Answer Visibility',
    channels: ['Google Search', 'AI Overviews', 'ChatGPT', 'Perplexity'],
    tagline:
      'Rank on Google and get your brand quoted in AI answers on Google AI Overviews, ChatGPT, and Perplexity.',
    cardDesc:
      "Show up on Google and get named when buyers ask ChatGPT, Perplexity, or Google's AI for a recommendation. AEO and GEO mean shaping your content so AI tools quote your brand.",
    problem:
      'Your site sits on page two or three, and when buyers ask an AI tool for a recommendation, it names your competitors.',
    solution:
      'We fix the technical issues holding your site back and build pages around the searches buyers make before they pay. Then we shape that content so AI tools can quote it.',
    deliverables: [
      'Technical SEO & Speed Audit',
      'Content Shaped for AI Answers',
      'Topic Clusters Around Buying Searches',
      'Digital PR & Schema Markup',
    ],
    outcome:
      "More of the right people find you on Google and in AI answers, and you don't pay for each click.",
    ctaLabel: 'Start Ranking Higher',
    metric: '+180% Organic Lift',
    metricLabel: 'Search Growth',
    cadence: '60–90 Days Compounding',
    image: '/images/team_office.jpg',
    icon: Search,
    accent: '#071B70',
  },
  {
    num: '03',
    id: 'social-media-marketing',
    group: 'creative',
    shortTitle: 'Social Media',
    title: 'Social Media Marketing',
    category: 'Short-Form Video & DM Funnels',
    channels: ['Instagram Reels', 'YouTube Shorts', 'Creator Content'],
    tagline:
      'Build an audience that buys, with regular Reels, creator collaborations, and Instagram DM funnels that turn followers into enquiries.',
    cardDesc:
      'Reels, creator collabs, and Instagram DM funnels that turn the people who follow you into people who buy from you.',
    problem:
      'Your posts get likes, but few sales, and nobody can say which content brings in buyers.',
    solution:
      'We plan Reels around the questions your buyers ask and partner with creators your audience already follows. Auto-replies in Instagram DMs then move people from a comment to an enquiry.',
    deliverables: [
      'Reels & YouTube Shorts Production',
      'Creator & Influencer Seeding',
      'Instagram DM Lead Funnels',
      'Profile Grid & Community Growth',
    ],
    outcome: 'Followers who message you, ask for prices, and buy.',
    ctaLabel: 'Start Social Growth',
    metric: '+410% Reach',
    metricLabel: 'Short-Form Lift',
    cadence: 'Weekly Content Drops',
    image: '/images/work_fashion.jpg',
    icon: Share2,
    accent: '#FF7900',
  },
  {
    num: '04',
    id: 'content-marketing',
    group: 'search',
    shortTitle: 'Content',
    title: 'Content Marketing',
    category: 'Buyer Enablement & BOFU',
    channels: ['Buying Guides', 'Comparison Pages', 'Whitepapers'],
    tagline:
      "Buying guides, comparison pages, and whitepapers that answer your buyers' questions and keep bringing in leads.",
    cardDesc:
      'Guides, comparison pages, and whitepapers your buyers read before they decide, with email follow-ups that bring them back.',
    problem:
      'Your blog gets visitors, but they read and leave without asking for a quote.',
    solution:
      'We write the pages buyers read right before they decide, like comparisons and pricing guides. Email follow-ups then bring those readers back.',
    deliverables: [
      'Comparison & Buying Guide Pages',
      'Whitepapers & Case Studies',
      'Pillar Pages That Link Your Topics',
      'Automated Email Follow-Ups',
    ],
    outcome: 'Content that turns readers into sales conversations you can count every month.',
    ctaLabel: 'Start My Content Plan',
    metric: '3.2X Pipeline',
    metricLabel: 'Inbound Velocity',
    cadence: 'Evergreen Monthly Assets',
    image: '/images/hero_studio.jpg',
    icon: FileText,
    accent: '#087CCB',
  },
  {
    num: '05',
    id: 'web-design-development',
    group: 'creative',
    shortTitle: 'Web & UI/UX',
    title: 'Web Design & Development',
    category: 'Next.js • Figma • CRO',
    channels: ['Figma', 'Next.js', 'Easy-Edit CMS'],
    tagline:
      'Websites that load in under a second, designed in Figma and built around one job: turning visitors into enquiries.',
    cardDesc:
      'Sites designed in Figma and built in Next.js that load in under a second and turn visitors into enquiries.',
    problem:
      'A slow, dated site loses visitors before the page loads, and the ones who stay struggle to find how to contact you.',
    solution:
      'We design every page in Figma first, then build it in Next.js, a modern way of building sites that keeps pages fast on mobile. Every form goes straight to your CRM and WhatsApp.',
    deliverables: [
      'Custom Design in Figma',
      'Fast Next.js Build',
      'Landing Pages for Your Ads',
      'Forms Linked to CRM, WhatsApp & Analytics',
    ],
    outcome: 'A site that loads fast on any phone and sends every enquiry straight to your team.',
    ctaLabel: 'Start My Website',
    metric: '99+ Core Vitals',
    metricLabel: '<0.9s Load SLA',
    cadence: '3–5 Weeks Launch',
    image: '/images/work_realestate.jpg',
    icon: Globe,
    accent: '#00BCEB',
  },
  {
    num: '06',
    id: 'amazon-marketing-ppc',
    group: 'acquisition',
    shortTitle: 'Amazon PPC',
    title: 'Amazon Marketing & PPC',
    category: 'Marketplace & Storefronts',
    channels: ['Sponsored Ads', 'Amazon DSP', 'A+ Content'],
    tagline:
      'Amazon ads with smart bidding, plus A+ content and brand storefronts that win the sale at a lower ACoS. ACoS is the share of sales you spend on ads, so lower is better.',
    cardDesc:
      'Smarter Amazon bidding, A+ content and brand storefronts that win the sale while you spend less on ads.',
    problem:
      'Your ad costs keep climbing while competitors take the top spots when shoppers search for your own products.',
    solution:
      "We rebuild your Sponsored Products and Sponsored Brands campaigns and upgrade your listings with A+ content. Amazon DSP ads then follow up with shoppers who looked but didn't buy.",
    deliverables: [
      'Sponsored Products & Sponsored Brands',
      'Amazon DSP Retargeting',
      'A+ Content & Brand Storefront',
      'Listing SEO & Total Ad Cost Control (TACoS)',
    ],
    outcome: 'More Amazon sales for every rupee you put into ads.',
    ctaLabel: 'Start Amazon Growth',
    metric: '-32% ACoS',
    metricLabel: 'Cost Compression',
    cadence: '14–21 Days Tuning',
    image: '/images/work_restaurant.jpg',
    icon: TrendingUp,
    accent: '#FF7900',
  },
  {
    num: '07',
    id: 'local-seo',
    group: 'search',
    shortTitle: 'Local Maps',
    title: 'Local SEO & Google Maps',
    category: 'Google 3-Pack & Footfall',
    channels: ['Google Business Profile', 'Maps Top 3', 'Reviews'],
    tagline:
      'Rank in the top 3 on Google Maps for nearby searches, so local shoppers call ahead and walk in.',
    cardDesc:
      'Top-3 spots on Google Maps for nearby searches, so more shoppers call, ask for directions, and visit your store.',
    problem:
      'People nearby search for what you sell and find the shop down the road first.',
    solution:
      'We set up and clean up your Google Business Profile and list you correctly on 60+ local directories. Automatic review requests keep fresh reviews coming in.',
    deliverables: [
      'Google Business Profile Setup',
      'Local Ranking Fixes for the Top 3',
      '60+ Directory Listings Kept in Sync',
      'Automatic Review Requests',
    ],
    outcome: 'More calls, direction requests, and walk-ins from people close by.',
    ctaLabel: 'Start Local SEO',
    metric: '+74% Footfall',
    metricLabel: 'Visits & Calls',
    cadence: '14–30 Days Lift',
    image: '/images/Sri Pandurangan Divine Fresh.png',
    icon: MapPin,
    accent: '#087CCB',
  },
  {
    num: '08',
    id: 'branding-creative',
    group: 'creative',
    shortTitle: 'Brand & Creative',
    title: 'Branding & Creative Design',
    category: 'Identity & Ad Creative Kits',
    channels: ['Brand Identity', 'Motion Ads', 'Packaging'],
    tagline:
      'A brand look people remember, plus ad creative tested for sales, so customers trust you at a premium price.',
    cardDesc:
      "Logos, brand guidelines, and ad creative kits made for your brand alone and tested for sales, so you can charge what you're worth.",
    problem:
      'Your brand looks like everyone else in your category, so buyers compare you on price alone.',
    solution:
      'We build a clear visual identity and a library of static and motion ads. Then we test the ads to see which ones sell.',
    deliverables: [
      'Visual Identity & Brand Guidelines',
      'Static & Motion Ad Kits',
      'Pitch Decks & Sales Material',
      'Packaging & Art Direction',
    ],
    outcome: 'A brand that looks worth the price across your ads, packaging, and pitch decks.',
    ctaLabel: 'Start My Brand Project',
    metric: '100% Bespoke',
    metricLabel: 'Conversion Creative',
    cadence: 'Weekly Hook Matrix',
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

const FILTER_TABS: { id: ServiceGroup; label: string }[] = [
  { id: 'all', label: 'All Practices (8)' },
  { id: 'acquisition', label: 'Paid & Marketplaces' },
  { id: 'search', label: 'Search, AI & Content' },
  { id: 'creative', label: 'Web, Social & Brand' },
];

export default function ServicesPage() {
  const [selectedServiceId, setSelectedServiceId] = useState(UNIFIED_SERVICES[0].id);
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>('all');
  const [activeChannelForSim, setActiveChannelForSim] = useState('Performance Marketing');
  const [spendTier, setSpendTier] = useState('₹1,00,000 – ₹2,50,000 / mo');

  const activeService =
    UNIFIED_SERVICES.find((s) => s.id === selectedServiceId) || UNIFIED_SERVICES[0];
  const ActiveIcon = activeService.icon;
  const simData = ROI_TIERS[activeChannelForSim] || ROI_TIERS['Performance Marketing'];
  const filteredServices =
    activeGroup === 'all'
      ? UNIFIED_SERVICES
      : UNIFIED_SERVICES.filter((s) => s.group === activeGroup);

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-white text-[#111827]">
      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION + COMPACT PILL QUICK-JUMP
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-8 pb-10 lg:pt-12 lg:pb-14 bg-hero-mesh border-b border-slate-200/80 overflow-hidden">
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

              <ScrollReveal delay={70}>
                <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.4rem] text-[#071B70] tracking-tight leading-[1.06]">
                  Eight Core Services.{' '}
                  <span className="bg-linear-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB] bg-clip-text text-transparent">
                    One Team Running Them.
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={130}>
                <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  NovaSpark&apos;s digital marketing services in India cover ads, search, AI answers, social Reels, content, and websites that load in under a second. One team runs them as one plan, and every channel answers to your revenue.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={180}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link href="/contact" className="btn-primary group">
                    <span>Get Your Growth Plan</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a href="#capability-explorer" className="btn-secondary group">
                    <span>See What&apos;s Included</span>
                    <ArrowDown className="w-4 h-4 text-[#087CCB] transition-transform group-hover:translate-y-0.5" />
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Clean Studio Image (Zero Overlays) */}
            <div className="lg:col-span-6">
              <ScrollReveal delay={110} direction="left" className="w-full">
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

          {/* Compact Pill Jump Bar */}
          <div className="mt-8 sm:mt-10 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
            <span className="font-mono-tag text-[10px] font-bold uppercase tracking-widest text-slate-400 mr-2">
              Quick Jump:
            </span>
            {UNIFIED_SERVICES.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.id}`}
                onClick={() => setSelectedServiceId(srv.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#071B70] text-xs font-semibold text-[#071B70] hover:text-white border border-slate-200/90 hover:border-[#071B70] transition-all shadow-2xs"
              >
                <span className="font-mono-tag text-[10px] text-[#087CCB] font-bold">
                  {srv.num}
                </span>
                <span>{srv.shortTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          UNIFIED INTERACTIVE SERVICE SCOPE CONSOLE
         ═══════════════════════════════════════════════════════════ */}
      <section
        id="capability-explorer"
        className="py-10 sm:py-14 bg-[#F7F9FC] border-b border-slate-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                Service scope
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                See What We Fix, Build and Deliver.
              </h2>
            </div>
            <p className="text-slate-600 text-sm max-w-md">
              Pick a service to see the problem we usually find, how we fix it, what you get, and how soon early numbers show up.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-[0_30px_68px_-18px_rgba(7,27,112,0.18)] grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white">
            {/* Left 4 Cols: Dark Royal Navy Rail + Live Visual */}
            <div className="lg:col-span-4 bg-linear-to-b from-[#071B70] via-[#06165A] to-[#040D36] text-white p-4 sm:p-5 flex flex-col justify-between gap-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />

              <div className="relative z-10 space-y-1">
                {UNIFIED_SERVICES.map((service) => {
                  const IconComp = service.icon;
                  const isSelected = service.id === selectedServiceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      onMouseEnter={() => setSelectedServiceId(service.id)}
                      className={`relative w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white/[0.15] text-white ring-1 ring-[#FFC400]/60 shadow-sm'
                          : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#FFC400]" />
                      )}
                      <div className="flex items-center gap-2.5 min-w-0 pl-1">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isSelected ? 'bg-[#FFC400] text-[#071B70]' : 'bg-white/[0.08] text-[#00BCEB]'
                          }`}
                        >
                          <IconComp className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-display font-bold text-xs sm:text-[13px] truncate">
                          {service.title}
                        </span>
                      </div>
                      <span
                        className={`font-mono-tag text-[10px] font-bold shrink-0 tabular-nums ${
                          isSelected ? 'text-[#FFC400]' : 'text-slate-500'
                        }`}
                      >
                        {service.num}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Live Preview Thumbnail */}
              <div className="relative z-10 hidden lg:block pt-3 border-t border-white/10 space-y-2">
                <div className="relative aspect-16/9 w-full rounded-xl overflow-hidden border border-white/15 bg-[#040D36]">
                  <Image
                    src={activeService.image}
                    alt={activeService.title}
                    fill
                    sizes="340px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono-tag px-0.5">
                  <span className="text-slate-300">{activeService.metricLabel}</span>
                  <span className="text-[#FFC400] font-bold">{activeService.metric}</span>
                </div>
              </div>
            </div>

            {/* Right 8 Cols: Crisp Executive Stage */}
            <div className="lg:col-span-8 p-5 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 bg-white">
              <div className="space-y-5">
                {/* Header + Channel Chips */}
                <div className="space-y-3 pb-4 border-b border-slate-100">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#EDF5FD] border border-[#087CCB]/20 flex items-center justify-center shrink-0">
                        <ActiveIcon className="w-5 h-5 text-[#087CCB]" />
                      </div>
                      <div>
                        <span className="font-mono-tag text-[10.5px] font-bold uppercase tracking-wider text-[#087CCB]">
                          {activeService.num} · {activeService.category}
                        </span>
                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071B70] leading-tight">
                          {activeService.title}
                        </h3>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.channels.map((ch) => (
                        <span
                          key={ch}
                          className="font-mono-tag text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600"
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeService.tagline}
                  </p>
                </div>

                {/* 3-Column Hairline Proof Bar */}
                <div className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200/80 py-3">
                  <div className="pr-3">
                    <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-400">
                      {activeService.metricLabel}
                    </div>
                    <div className="font-display font-extrabold text-base sm:text-xl text-[#071B70] tabular-nums mt-0.5">
                      {activeService.metric}
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-400">
                      Cadence / Signal
                    </div>
                    <div className="font-display font-extrabold text-base sm:text-xl text-[#087CCB] tabular-nums mt-0.5">
                      {activeService.cadence}
                    </div>
                  </div>
                  <div className="pl-3">
                    <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-400">
                      Reporting
                    </div>
                    <div className="font-display font-extrabold text-base sm:text-xl text-[#071B70] mt-0.5">
                      Weekly + Live
                    </div>
                  </div>
                </div>

                {/* Crisp Problem vs Our Fix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <div className="flex items-center gap-1.5 font-mono-tag text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <XCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>Problem</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {activeService.problem}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#EDF5FD]/75 border border-[#087CCB]/25 space-y-1">
                    <div className="flex items-center gap-1.5 font-mono-tag text-[10px] font-bold uppercase tracking-wider text-[#087CCB]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#087CCB]" />
                      <span>Our fix</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#071B70] font-medium leading-relaxed">
                      {activeService.solution}
                    </p>
                  </div>
                </div>

                {/* What you get */}
                <div className="space-y-2">
                  <div className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    What you get
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {activeService.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 py-2 border-b border-slate-100 text-xs sm:text-[13px] font-semibold text-[#071B70]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#087CCB] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clean Result & Button Bar */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="border-l-2 border-[#087CCB] pl-3 text-xs text-slate-600 leading-relaxed">
                  <strong className="text-[#071B70]">Result:</strong> {activeService.outcome}
                </p>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={`#${activeService.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 hover:border-[#087CCB] text-xs font-bold text-[#071B70] transition-colors"
                  >
                    <span>See Full Card</span>
                    <ArrowDown className="w-3.5 h-3.5 text-[#087CCB]" />
                  </a>
                  <Link
                    href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                    className="btn-primary group !min-h-[2.65rem] !px-5 !text-xs"
                  >
                    <span>{activeService.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ALL 8 SERVICES — FILTERABLE VISUAL BENTO GRID
         ═══════════════════════════════════════════════════════════ */}
      <section id="all-services-grid" className="py-10 sm:py-14 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
                Everything we offer
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                All Eight Growth Practices.
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                NovaSpark is a digital marketing agency in India for growing brands that want ads, search, social and their website run by one accountable team. Best for D2C and e-commerce brands, local businesses, B2B companies and Amazon sellers.
              </p>
            </div>

            {/* Clean Category Filter Pills */}
            <div className="flex flex-wrap gap-2 shrink-0">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGroup(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    activeGroup === tab.id
                      ? 'bg-[#071B70] text-white border-[#071B70] shadow-xs'
                      : 'bg-[#F7F9FC] text-slate-600 border-slate-200/80 hover:border-[#087CCB]/50 hover:text-[#071B70]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((service) => {
              const IconComp = service.icon;
              return (
                <ScrollReveal key={service.id}>
                  <div
                    id={service.id}
                    className="card-tactile p-4 sm:p-6 flex flex-col justify-between gap-5 h-full scroll-mt-24 group relative overflow-hidden"
                  >
                    {/* Hover Accent Top Strip */}
                    <div
                      className="absolute inset-x-0 top-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: `linear-gradient(90deg, ${service.accent}, #00BCEB)` }}
                    />

                    <div className="space-y-4">
                      {/* Clean 16:9 Photo Frame (Zero Overlays) */}
                      <div className="relative aspect-16/9 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 560px"
                        />
                      </div>

                      {/* Meta & Metric Row */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono-tag text-[10.5px] font-bold uppercase tracking-wider text-[#087CCB]">
                          <IconComp className="w-3.5 h-3.5" />
                          <span>{service.num} · {service.category}</span>
                        </span>
                        <span className="font-mono-tag text-[11px] font-bold text-[#071B70] bg-[#FFC400]/30 px-2.5 py-0.5 rounded-full tabular-nums shrink-0">
                          {service.metric}
                        </span>
                      </div>

                      {/* Concise Title + Card Description */}
                      <div className="space-y-1.5">
                        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#071B70] group-hover:text-[#087CCB] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {service.cardDesc}
                        </p>
                      </div>

                      {/* Clean 2x2 Hairline Deliverables */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-1">
                        {service.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 py-1 border-b border-slate-100 text-xs font-medium text-slate-700"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#087CCB] shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Clean Button Placement at Card Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="font-mono-tag text-[11px] text-slate-500 truncate">
                        {service.channels.join(' • ')}
                      </span>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn-primary group/btn !min-h-[2.45rem] !px-4 !py-2 !text-xs shrink-0"
                      >
                        <span>Get Plan</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INTERACTIVE 90-DAY CHANNEL BENCHMARK ESTIMATOR
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 bg-[#F7F9FC] border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white p-6 sm:p-10 shadow-[0_28px_64px_-16px_rgba(7,27,112,0.45)] border border-white/10 overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-35 pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-2 font-mono-tag text-[10.5px] font-bold uppercase tracking-widest text-[#FFC400]">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Channel Benchmark Estimator</span>
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  Estimate Your 90-Day Growth Output.
                </h2>

                <div className="space-y-4">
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

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white/[0.08] border border-white/15 p-5 sm:p-6 space-y-4 backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                    <span className="font-mono-tag text-[11px] font-bold uppercase tracking-wider text-[#FFC400]">
                      90-Day Benchmark
                    </span>
                    <span className="font-mono-tag text-[10px] text-slate-300">{spendTier}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 tabular-nums">
                    <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Volume</div>
                      <div className="font-display font-extrabold text-xl text-white mt-0.5">
                        {simData.leads}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Return</div>
                      <div className="font-display font-extrabold text-xl text-[#00BCEB] mt-0.5">
                        {simData.roas}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Signal Time</div>
                      <div className="font-display font-bold text-sm text-white mt-0.5">
                        {simData.time}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Key Advantage</div>
                      <div className="font-display font-bold text-sm text-[#FFC400] mt-0.5">
                        {simData.boost}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(activeChannelForSim)}`}
                    className="btn-gold group w-full justify-center"
                  >
                    <span>Get Roadmap for {activeChannelForSim}</span>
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
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-white via-[#F7F9FC] to-[#EDF4FC] p-7 sm:p-12 border border-slate-200/90 shadow-[0_24px_54px_-16px_rgba(7,27,112,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="space-y-2.5 max-w-2xl">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Free strategy audit</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#071B70] tracking-tight leading-tight">
                Not Sure Which Channels to Start With?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We&apos;ll check your ads, search rankings, and website speed, then hand you a clear roadmap before you spend a rupee with us.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link href="/contact" className="btn-primary group justify-center">
                <span>Request My Free Audit</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/918280788689"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                <span>Chat With Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
