'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Compass,
  Sparkles,
  BarChart3,
  Shield,
  RefreshCw,
  Award,
  Quote,
  Plus,
  Minus,
  Zap,
  Search,
  Share2,
  FileText,
  Globe,
  TrendingUp,
  Target,
  Code2,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import GrowthJourney from '@/components/GrowthJourney';
import {
  AGENCY_CASE_STUDIES,
  AGENCY_CLIENT_LOGOS,
  AGENCY_METRICS_HIGHLIGHTS,
  AGENCY_TEAM,
} from '@/lib/agency-data';

const HDM_ROLES = [
  {
    id: 'web' as const,
    label: 'Web Design & Dev',
    badge: 'POPULAR',
    cadence: 'Daily Delivery Sprints',
    detail: 'Custom websites, redesigns, e-commerce stores, and high-performing web apps shipped to US, AU & CA standards.',
    deliverables: ['Custom Redesigns', 'Shopify & E-Commerce', 'Next.js Web Apps'],
  },
  {
    id: 'squads' as const,
    label: 'Dedicated Squads',
    badge: '3·5·7 SQUADS',
    cadence: 'Embedded in Your Slack',
    detail: 'Deploy pre-vetted full-time 3, 5, or 7-specialist SEO, Ads & Content teams working straight inside your Slack.',
    deliverables: ['Technical SEO Lead', 'Meta & Google Buyer', 'Content & Reels'],
  },
  {
    id: 'growth' as const,
    label: 'The Growth Bundle',
    badge: 'TURNKEY ENGINE',
    cadence: 'All-in-One Acquisition',
    detail: 'Your turnkey marketing engine combining search rankings, paid social & search ads, content, and vertical Reels.',
    deliverables: ['Organic Rankings', 'Search & Social Ads', 'Vertical Reels'],
  },
  {
    id: 'hourly' as const,
    label: 'Hire by the Hour',
    badge: 'PAY-AS-YOU-GO',
    cadence: 'Zero Lock-In Terms',
    detail: 'Flexible pay-as-you-go sprints for ad builds, technical SEO audits, creative edits, and landing pages.',
    deliverables: ['Ad Campaign Builds', 'SEO Tech Audits', 'Landing Page Edits'],
  },
];

const COPILOT_NODES = [
  {
    id: 'seo' as const,
    label: 'SEO & Local Maps',
    detail: 'Rank #1 on Google across India with technical SEO, Google Maps 3-Pack authority, and high-intent search capture.',
  },
  {
    id: 'ads' as const,
    label: 'Google & Meta Ads',
    detail: 'High-ROAS Google Search, Meta CAPI, LinkedIn B2B, and Amazon PPC engineered for verified full-funnel return.',
  },
  {
    id: 'web' as const,
    label: 'Next.js Websites',
    detail: 'Sub-second (<0.9s) Next.js 15 web engineering and high-converting landing systems built for Indian growth brands.',
  },
  {
    id: 'social' as const,
    label: 'Social & E-Commerce',
    detail: 'Thumb-stopping Reels, creative branding, and D2C store scaling across 10 integrated growth practices.',
  },
];

const BUSINESS_VERTICALS = [
  {
    num: '01',
    id: 'hire-desi-marketer',
    name: 'Hire Desi Marketer (HDM)',
    domain: 'hiredesimarketer.com',
    href: 'https://www.hiredesimarketer.com/',
    tag: 'Global Markets • USA, Australia & Canada',
    marketLabel: 'International Teams • USA • Australia • Canada • UK',
    storyHook: 'Built for global teams scaling faster without agency bloat.',
    summary:
      'Delivers custom Web Design & Development alongside Dedicated Marketing Squads, turnkey Growth Bundles, and flexible hourly execution for teams across the USA, Australia, and Canada.',
    points: ['Web Design & Dev', 'Dedicated Squads', 'Growth Bundle & Hourly'],
    accent: '#FF7900',
  },
  {
    num: '02',
    id: 'marketing-copilot',
    name: 'Marketing Copilot',
    domain: 'marketingcopilot.in',
    href: 'https://marketingcopilot.in/',
    tag: 'Indian Market • 10 Full-Stack Practices',
    marketLabel: 'Pan-India Businesses • D2C, Local & Enterprise',
    storyHook: 'Built for Indian brands scaling search, paid media, and web under one roof.',
    summary:
      'NovaSpark’s full-stack Indian growth arm uniting SEO & Local Maps, Google & Meta Ads, LinkedIn B2B, Amazon PPC, and sub-second Next.js websites across 50+ scaled brands.',
    points: ['SEO & Local Maps', 'Google & Meta Ads', 'Next.js Websites'],
    accent: '#087CCB',
  },
];

const CORE_SERVICES_ECOSYSTEM = [
  {
    num: '01',
    id: 'performance-marketing',
    title: 'Performance Marketing',
    subtitle: 'Google Ads • Meta Ads • LinkedIn Ads',
    description:
      'Algorithmic multi-channel acquisition engineered with first-party CAPI attribution to lower CPA and scale profitable revenue.',
    metric: '3.8X – 4.8X ROAS',
    icon: Zap,
    accent: '#087CCB',
    href: '/services/performance-marketing',
  },
  {
    num: '02',
    id: 'seo-aeo-geo',
    title: 'SEO, AEO & GEO',
    subtitle: 'Search Engine Optimization • Answer Engine • Generative Engine',
    description:
      'Capture compounding organic demand across Google Search, AI Overviews, ChatGPT, and Perplexity with technical authority.',
    metric: '+180% Organic Lift',
    icon: Search,
    accent: '#071B70',
    href: '/services/seo-aeo-geo',
  },
  {
    num: '03',
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    subtitle: 'Short-Form Video • Community • Creator UGC',
    description:
      'Build cultural relevance and active buyer communities through high-tempo Reels, editorial grids, and direct DM conversion funnels.',
    metric: '+410% Organic Reach',
    icon: Share2,
    accent: '#FF7900',
    href: '/services/social-media-marketing',
  },
  {
    num: '04',
    id: 'content-marketing',
    title: 'Content Marketing',
    subtitle: 'Thought Leadership • Buyer Enablement • BOFU Assets',
    description:
      'Shorten enterprise and D2C sales cycles with authoritative bottom-of-funnel playbooks, comparison guides, and semantic whitepapers.',
    metric: '3.2X Pipeline Velocity',
    icon: FileText,
    accent: '#087CCB',
    href: '/services/content-marketing',
  },
  {
    num: '05',
    id: 'web-design-development',
    title: 'Web Design & Development',
    subtitle: 'Next.js Architecture • UI/UX Systems • CRO',
    description:
      'Sub-800ms custom Next.js websites, bespoke Figma design systems, and conversion-engineered landing pages built to close deals.',
    metric: '99+ Core Web Vitals',
    icon: Globe,
    accent: '#00BCEB',
    href: '/services/web-design-development',
  },
  {
    num: '06',
    id: 'amazon-marketing-ppc',
    title: 'Amazon Marketing & PPC',
    subtitle: 'Sponsored Ads • Amazon DSP • Buy Box Defense',
    description:
      'Dominate marketplace categories with algorithmic bid harvesting, programmatic DSP retargeting, and A+ Brand Storefront CRO.',
    metric: '-32% ACoS Reduction',
    icon: TrendingUp,
    accent: '#FFC400',
    href: '/services/amazon-marketing-ppc',
  },
];

const DIFFERENTIATORS = [
  {
    step: '01',
    icon: Compass,
    title: 'Strategy Before Execution',
    desc: 'We never spend a rupee on media or publish content without first validating customer intent, unit economics, and competitive whitespace.',
    traditional: 'Jumps straight into running generic ads or posting templates without unit-economic modeling.',
    novaspark: 'Forensic audience, margin, and competitor whitespace validation before launching a single campaign.',
    guarantee: '90-Day Strategic Blueprint',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Creativity With Purpose',
    desc: 'Design is never decorative indulgence. Every visual asset is engineered to communicate authority, build trust, and convert buyers.',
    traditional: 'Designs pretty graphics in isolation with zero connection to conversion rate or CAC.',
    novaspark: 'Direct-response art direction and high-converting UX built around buyer psychology.',
    guarantee: 'Conversion-Tested Creative',
  },
  {
    step: '03',
    icon: BarChart3,
    title: 'Data-Driven Decisions',
    desc: 'We replace subjective opinions with statistical rigor—structured experimentation, cohort tracking, and revenue attribution.',
    traditional: 'Optimizes for vanity clicks, impressions, and surface-level reach reports.',
    novaspark: 'First-party CAPI attribution, cohort LTV tracking, and structured A/B experimentation.',
    guarantee: 'Server-Side Attribution',
  },
  {
    step: '04',
    icon: Shield,
    title: 'Transparent Performance',
    desc: 'Direct dashboard access, zero hidden media markups, and unvarnished reporting on exactly what was invested and returned.',
    traditional: 'Hides behind monthly PDF summaries and bundles agency fees inside ad spend.',
    novaspark: '100% client-owned ad accounts, live Looker dashboards, and zero hidden media markups.',
    guarantee: '100% Asset Ownership',
  },
  {
    step: '05',
    icon: RefreshCw,
    title: 'Continuous Optimization',
    desc: 'Campaigns are never set and forgotten. We iterate creative hooks, landing UX, and bidding models every single week.',
    traditional: 'Launches campaigns once at month start and rarely refreshes creative until ROAS collapses.',
    novaspark: 'Weekly optimization sprints cutting wasted spend and scaling winning creative angles.',
    guarantee: 'Weekly Growth Sprints',
  },
  {
    step: '06',
    icon: Award,
    title: 'Senior Operator Led',
    desc: 'Your growth strategy is directed by seasoned practitioners with over a decade of hands-on experience, never junior coordinators.',
    traditional: 'Pitches you with senior partners, then hands your account to junior interns after signing.',
    novaspark: 'Hands-on senior strategists and engineers directly managing your growth roadmap.',
    guarantee: 'Dedicated Practice Leads',
  },
];

const INDUSTRIES = [
  {
    title: 'E-Commerce & D2C Brands',
    challenge: 'Rising CAC & cart abandonment',
    desc: 'High-converting catalog funnels, Performance Max, Meta CAPI, and retention loops built for profitable scale.',
    metric: '4.8X Avg ROAS',
    image: '/images/work_ecommerce.jpg',
  },
  {
    title: 'Luxury Home & Lifestyle',
    challenge: 'Positioning high-ticket craft nationally',
    desc: 'Search-intent capture, editorial creative direction, and affluent buyer retargeting for artisanal brands.',
    metric: '+240% Revenue',
    image: '/images/work_fashion.jpg',
  },
  {
    title: 'Real Estate & Infrastructure',
    challenge: 'Unqualified lead volume',
    desc: 'Geo-targeted commercial search campaigns, luxury landing experiences, and instant CRM lead routing.',
    metric: '480+ Leads/mo',
    image: '/images/work_realestate.jpg',
  },
  {
    title: 'Healthcare & Retail Clinics',
    challenge: 'Driving consistent local bookings',
    desc: 'Hyper-local Google 3-Pack domination, review velocity systems, and nearby intent capture.',
    metric: '+74% Footfall',
    image: '/images/work_healthcare.jpg',
  },
  {
    title: 'Fine Dining & Hospitality',
    challenge: 'Weekday occupancy & banquet bookings',
    desc: 'Cinematic culinary reels, creator tasting campaigns, and direct reservation funnels.',
    metric: '96% Occupancy',
    image: '/images/work_restaurant.jpg',
  },
  {
    title: 'EdTech & Professional Services',
    challenge: 'High-intent enrollment pipelines',
    desc: 'Full-funnel search capture, webinar lead funnels, and automated WhatsApp nurture.',
    metric: '3.4X Pipeline',
    image: '/images/work_edtech.jpg',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'NovaSpark transformed our artisanal luxury decor brand from ₹5L/month ad spend into a multi-crore national business. Their strategic precision with Google PMax and unit economics is unmatched in the agency ecosystem.',
    author: 'Rohan Verma',
    role: 'Co-Founder & CEO',
    company: 'Medallion House',
    metric: '+240% Revenue Growth',
    image: '/images/Medallion house.jpg',
    logo: '/images/clients/medallion-house.png',
  },
  {
    quote:
      'Dominating 180+ commercial keywords on Google without burning millions on marketplace ads changed our entire profit margin. Organic search now generates 54% of our total revenue predictably every month.',
    author: 'Ananya Mohapatra',
    role: 'Founder',
    company: 'Ekatraa Organics',
    metric: '180+ #1 Rankings',
    image: '/images/Ekatraa.jpg',
    logo: '/images/clients/ekatraa.png',
  },
  {
    quote:
      'Our retail stores experienced an immediate 74% increase in verified walk-in footfall across Bhubaneswar. Their Google Maps 3-Pack engine and review funnels gave us undisputed local market leadership.',
    author: 'Dr. Debabrata Sen',
    role: 'Managing Director',
    company: 'Sri Pandurangan Divine Fresh',
    metric: '+310% Local Impressions',
    image: '/images/Sri Pandurangan Divine Fresh.png',
    logo: '/images/clients/sri-pandurangan-divine-fresh.png',
  },
  {
    quote:
      'NovaSpark’s video creative testing matrix cut our booking acquisition cost in half. We generated over 3,200 tour bookings in our highest season ever with direct WhatsApp lead routing.',
    author: 'Priyanka Das',
    role: 'Growth Director',
    company: 'Weekend Bhraman',
    metric: '-48% Cost Per Booking',
    image: '/images/Weekend Bhraman Tour Planner.jpg',
    logo: '/images/clients/weekend-bhraman.png',
  },
];

const ARTICLES = [
  {
    title: 'First-Party Tracking in 2026: Why Meta CAPI & Server-Side Attribution Are Mandatory',
    category: 'Performance Marketing',
    readTime: '5 min read',
    date: 'July 2026',
    desc: 'How third-party cookie phase-outs impacted ad costs and why first-party server-side tracking pipelines restore 30%+ attribution accuracy.',
    image: '/images/work_ecommerce.jpg',
  },
  {
    title: 'Next.js vs WordPress: How Sub-Second Load Speeds Multiply E-Commerce Conversion Rates',
    category: 'Web Engineering',
    readTime: '6 min read',
    date: 'June 2026',
    desc: 'A technical analysis of why modern headless Next.js architectures achieve 99+ Lighthouse scores and lower Google Ads cost-per-click.',
    image: '/images/work_realestate.jpg',
  },
  {
    title: 'The Local 3-Pack Playbook: How Multi-Store Retailers Own Google Maps Traffic',
    category: 'Local SEO Strategy',
    readTime: '4 min read',
    date: 'May 2026',
    desc: 'The exact framework used to generate 18,400+ monthly direction requests and calls for retail chains across Eastern India.',
    image: '/images/work_edtech.jpg',
  },
];

const FAQS = [
  {
    q: 'What makes NovaSpark different from other digital marketing agencies?',
    a: 'Most agencies operate in silos where designers don’t know CAC and media buyers don’t understand brand equity. At NovaSpark, "Your Business, Our Strategy" means we take full-funnel ownership—connecting strategy, creative production, Next.js engineering, and first-party attribution to optimize for net revenue rather than vanity impressions.',
  },
  {
    q: 'What is your typical engagement model and monthly budget?',
    a: 'We work primarily on monthly retainers tailored to your stage of growth. Typical ad spend managed ranges from ₹1,00,000 to ₹10,00,000+ per month, with full campaign execution, continuous creative testing, and weekly strategy syncs. We also offer project-based web design and technical SEO audits.',
  },
  {
    q: 'How quickly can we expect to see measurable results from our campaigns?',
    a: 'Paid media channels (Google Search, PMax, Meta Ads) begin generating qualified leads and sales within the first 7 to 14 days post tracking calibration. Organic SEO and authority content assets build momentum across 60 to 90 days, delivering compounding customer acquisition for years.',
  },
  {
    q: 'How do you handle attribution post-iOS tracking changes and cookie deprecation?',
    a: 'We implement server-side tracking via Meta Conversions API (CAPI), Google Enhanced Conversions, and first-party server analytics. This ensures high data fidelity without relying on fragile third-party browser cookies, feeding accurate revenue data back into bidding algorithms.',
  },
  {
    q: 'Do you require long-term lock-in contracts?',
    a: 'No. While marketing systems compound over 3 to 6 months, we believe client retention should be earned every 30 days through audited performance.',
  },
  {
    q: 'Who will actually manage my marketing campaigns day-to-day?',
    a: 'Your account is directed by senior growth operators with over a decade of hands-on experience, supported by specialized technical SEO architects, UI/UX engineers, and conversion copywriters.',
  },
];

export default function HomePage() {
  const [copilotNode, setCopilotNode] = useState<'seo' | 'ads' | 'web' | 'social'>('seo');
  const [hdmRole, setHdmRole] = useState<'web' | 'squads' | 'growth' | 'hourly'>('web');
  const [activeDiffIdx, setActiveDiffIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const activeCopilotDetail = COPILOT_NODES.find((n) => n.id === copilotNode) || COPILOT_NODES[0];
  const activeHdmDetail = HDM_ROLES.find((r) => r.id === hdmRole) || HDM_ROLES[0];
  const featuredStudy = AGENCY_CASE_STUDIES.find((p) => p.featured) || AGENCY_CASE_STUDIES[0];
  const supportingStudies = AGENCY_CASE_STUDIES.filter((p) => p.slug !== featuredStudy.slug).slice(0, 2);
  const activeDiff = DIFFERENTIATORS[activeDiffIdx];
  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-white text-[#111827] max-w-full">
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1 — HERO (EXECUTIVE EDITORIAL + AUDITED TELEMETRY)
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-5 pb-8 sm:pt-7 sm:pb-12 lg:pt-12 lg:pb-16 bg-gradient-to-b from-[#F7F9FC] via-[#FAFBFD] to-white border-b border-slate-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <ScrollReveal delay={40}>
                <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#087CCB]" />
                  <span className="font-mono-tag text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#071B70]">
                    Your Business, Our Strategy
                  </span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h1 className="font-display font-black text-[1.95rem] sm:text-5xl lg:text-[3.5rem] text-[#071B70] tracking-tight leading-[1.08]">
                  Turn Digital Attention{' '}
                  <span className="text-[#087CCB] block sm:inline">Into Business Growth.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={160}>
                <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  We combine creative direction, first-party data attribution, and full-funnel engineering to help ambitious brands scale revenue predictably.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={220}>
                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                  <Link href="/contact" className="btn-primary group justify-center">
                    <span>Let&apos;s Grow Together</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link href="/case-studies" className="btn-secondary group justify-center">
                    <span>Explore Our Work</span>
                    <ArrowRight className="w-4 h-4 text-[#087CCB] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={280}>
                <div className="pt-4 border-t border-slate-200/90 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg tabular-nums">
                  <div>
                    <div className="font-display font-black text-lg sm:text-2xl text-[#071B70]">100%</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Audited Real Data</div>
                  </div>
                  <div>
                    <div className="font-display font-black text-lg sm:text-2xl text-[#087CCB]">3.8X</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Average Client ROAS</div>
                  </div>
                  <div>
                    <div className="font-display font-black text-lg sm:text-2xl text-[#071B70]">+240%</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Average Revenue Lift</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 relative">
              <ScrollReveal delay={150} direction="left" className="w-full relative z-10">
                <div className="relative rounded-2xl border border-slate-200/90 bg-white p-1.5 sm:p-2.5 shadow-[0_24px_56px_-16px_rgba(7,27,112,0.16)]">
                  <div className="relative w-full aspect-4/3 rounded-xl overflow-hidden bg-slate-100">
                    <Image
                      src="/images/hero_studio.jpg"
                      alt="NovaSpark Digital Marketing Agency Studio"
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 640px"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2 — PERFORMANCE SCOREBOARD & CLIENT MARQUEE
         ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-6 sm:py-9 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5 lg:gap-0 lg:divide-x divide-slate-200 tabular-nums">
            {AGENCY_METRICS_HIGHLIGHTS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-3 sm:p-0 rounded-xl sm:rounded-none bg-[#F7F9FC] sm:bg-transparent border border-slate-200/70 sm:border-0 ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                } ${idx > 0 ? 'lg:pl-6' : ''} ${idx < 4 ? 'lg:pr-6' : ''}`}
              >
                <div className="font-display font-black text-xl sm:text-3xl text-[#071B70] tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold text-slate-800 mt-0.5 sm:mt-1">{metric.label}</div>
                <div className="text-[10px] sm:text-[11px] text-[#087CCB] mt-0.5 font-mono-tag">{metric.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 sm:py-6 bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 text-center">
          <span className="font-mono-tag text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Trusted by ambitious brands across India
          </span>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee items-center">
            {[...AGENCY_CLIENT_LOGOS, ...AGENCY_CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center justify-center mx-4 sm:mx-7 px-3.5 py-2 rounded-xl bg-[#F7F9FC] border border-slate-200/70 shadow-2xs shrink-0 hover:border-[#087CCB]/40 transition-colors"
              >
                <div className="relative h-7 w-24 sm:h-8 sm:w-28">
                  <Image
                    src={client.src}
                    alt={client.name}
                    fill
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2 — OUR BUSINESS VERTICALS (CARD-FREE EDITORIAL STORY + GRAPHICS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F7F9FC] border-b border-slate-200" id="verticals">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Concise Prologue Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-7 sm:pb-9 border-b border-slate-200/90">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-[2px] bg-[#087CCB] shrink-0" />
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                  Our Business Verticals
                </span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight leading-[1.1]">
                Two Specialized Ventures.{' '}
                <span className="text-[#087CCB]">One Growth Engine.</span>
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
              One venture serving <strong className="text-[#071B70] font-semibold">USA, Australia &amp; Canada</strong> with web engineering and dedicated squads, and one built for the <strong className="text-[#071B70] font-semibold">Indian market</strong> across 10 full-stack practices.
            </p>
          </div>

          {/* Flowing Editorial Chapters with 60/40 Visual-to-Copy Ratio */}
          <div className="divide-y divide-slate-200/90">
            {/* Chapter 01 — Hire Desi Marketer (HDM First: 40% Text Left, 60% Interactive Stage Right) */}
            <ScrollReveal>
              <div className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-center">
                {/* 40% Copy Column */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display font-black text-3xl sm:text-4xl text-[#FF7900]/30 tabular-nums leading-none">
                      01
                    </span>
                    <span className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#FF7900]">
                      {BUSINESS_VERTICALS[0].tag}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071B70] tracking-tight">
                      {BUSINESS_VERTICALS[0].name}
                    </h3>
                    <p className="font-display font-semibold text-sm sm:text-base text-[#071B70] leading-snug">
                      {BUSINESS_VERTICALS[0].storyHook}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {BUSINESS_VERTICALS[0].summary}
                  </p>

                  {/* Interactive Service & Model Selectors */}
                  <div className="space-y-2.5 pt-0.5">
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs">
                      {HDM_ROLES.map((role) => {
                        const isSelected = hdmRole === role.id;
                        return (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() => setHdmRole(role.id)}
                            onMouseEnter={() => setHdmRole(role.id)}
                            className={`inline-flex items-center gap-1.5 py-0.5 border-b-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#FF7900] text-[#071B70] font-bold'
                                : 'border-transparent text-slate-500 hover:text-[#071B70] font-medium'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform ${
                                isSelected ? 'bg-[#FF7900] scale-125' : 'bg-slate-300'
                              }`}
                            />
                            <span>{role.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="border-l-2 border-[#FF7900]/55 pl-3 text-xs text-[#071B70] font-medium leading-relaxed min-h-[2.4rem] flex items-center">
                      {activeHdmDetail.detail}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href={BUSINESS_VERTICALS[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 hover:border-[#FF7900] text-xs font-bold text-[#071B70] hover:text-[#FF7900] shadow-2xs transition-colors group"
                    >
                      <span>Visit {BUSINESS_VERTICALS[0].domain}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7900] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* 60% Interactive Cross-Border Execution Stage — HDM */}
                <div className="lg:col-span-6 space-y-5">
                  {/* Top Architecture: Unified Global Orbit + Active Market Horizon */}
                  <div className="relative pt-2 pb-1">
                    {/* Balanced Great-Circle SVG Arcs connecting Hub -> 3 Markets */}
                    <svg
                      viewBox="0 0 600 130"
                      className="hidden sm:block absolute inset-x-0 top-0 w-full h-full pointer-events-none select-none"
                      preserveAspectRatio="none"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="hdmArcWarm" x1="0%" y1="50%" x2="100%" y2="50%">
                          <stop offset="0%" stopColor="#FF7900" />
                          <stop offset="55%" stopColor="#FFC400" />
                          <stop offset="100%" stopColor="#087CCB" />
                        </linearGradient>
                      </defs>

                      {/* Smooth Arcs from Left Hub (x:115, y:65) to Market Destinations (x:255..590) */}
                      <path d="M126 52 C210 14, 290 14, 342 36" stroke="#E2E8F0" strokeWidth="1.6" />
                      <path
                        d="M126 52 C210 14, 290 14, 342 36"
                        stroke="url(#hdmArcWarm)"
                        strokeWidth="2.2"
                        strokeDasharray="8 12"
                        className="animate-beam-flow"
                      />

                      <path d="M132 66 L342 66" stroke="#E2E8F0" strokeWidth="1.6" />
                      <path
                        d="M132 66 L342 66"
                        stroke="#087CCB"
                        strokeWidth="2.2"
                        strokeDasharray="8 12"
                        className="animate-beam-flow"
                      />

                      <path d="M126 80 C210 116, 290 116, 342 96" stroke="#E2E8F0" strokeWidth="1.6" />
                      <path
                        d="M126 80 C210 116, 290 116, 342 96"
                        stroke="#FFC400"
                        strokeWidth="2.2"
                        strokeDasharray="8 12"
                        className="animate-beam-flow"
                      />

                      <circle r="3.2" fill="#FF7900">
                        <animateMotion dur="1.9s" repeatCount="indefinite" path="M126 52 C210 14, 290 14, 342 36" />
                      </circle>
                      <circle r="3.2" fill="#00BCEB">
                        <animateMotion dur="2.1s" repeatCount="indefinite" path="M132 66 L342 66" />
                      </circle>
                      <circle r="3.2" fill="#FFC400">
                        <animateMotion dur="2s" repeatCount="indefinite" path="M126 80 C210 116, 290 116, 342 96" />
                      </circle>
                    </svg>

                    <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5">
                      {/* Left: HDM Precision Orbit Hub */}
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="relative flex items-center justify-center w-28 h-28">
                          <svg viewBox="0 0 112 112" className="absolute inset-0 w-full h-full pointer-events-none" fill="none">
                            <circle cx="56" cy="56" r="52" stroke="#FF7900" strokeOpacity="0.28" strokeWidth="1.2" className="animate-beacon-ripple" />
                            <g className="animate-orbit-slow">
                              <circle cx="56" cy="56" r="46" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="6 6" />
                              <circle cx="56" cy="10" r="3" fill="#087CCB" />
                              <circle cx="102" cy="56" r="3" fill="#FF7900" />
                              <circle cx="56" cy="102" r="3" fill="#00BCEB" />
                              <circle cx="10" cy="56" r="3" fill="#FFC400" />
                            </g>
                          </svg>

                          <div className="relative w-[76px] h-[76px] rounded-full bg-linear-to-br from-[#1238B8] via-[#071B70] to-[#040D3B] shadow-[0_16px_32px_-10px_rgba(7,27,112,0.5)] border border-[#FFC400]/50 flex flex-col items-center justify-center text-center">
                            <span className="font-mono-tag text-[9.5px] font-extrabold tracking-widest text-[#FFC400]">
                              HDM
                            </span>
                            <span className="font-display font-extrabold text-[11px] tracking-wide text-white leading-tight mt-0.5">
                              SQUAD
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#FF7900]/40 shadow-xs">
                            <Globe className="w-3 h-3 text-[#FF7900]" />
                            <span className="font-mono-tag text-[9.5px] font-bold uppercase tracking-wider text-[#FF7900]">
                              Global Hub
                            </span>
                          </div>
                          <div className="font-display font-bold text-xs text-[#071B70]">
                            Pre-Vetted Execution
                          </div>
                          <div className="font-mono-tag text-[10px] text-slate-500">
                            7-Day Squad Launch
                          </div>
                        </div>
                      </div>

                      {/* Right: Destination Regions Grid */}
                      <div className="grid grid-cols-3 sm:grid-cols-1 gap-2 w-full sm:w-[215px]">
                        <div className="rounded-xl px-3 py-2 bg-white border border-slate-200/90 shadow-xs flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-[#FF7900] shrink-0" />
                            <span className="font-display font-bold text-xs text-[#071B70] truncate">USA</span>
                          </div>
                          <span className="font-mono-tag text-[9.5px] font-semibold text-[#FF7900] shrink-0">EST • PST</span>
                        </div>

                        <div className="rounded-xl px-3 py-2 bg-[#071B70] text-white shadow-sm flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-[#FFC400] shrink-0" />
                            <span className="font-display font-bold text-xs truncate">Australia</span>
                          </div>
                          <span className="font-mono-tag text-[9.5px] font-semibold text-[#FFC400] shrink-0">AEST</span>
                        </div>

                        <div className="rounded-xl px-3 py-2 bg-white border border-slate-200/90 shadow-xs flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-[#087CCB] shrink-0" />
                            <span className="font-display font-bold text-xs text-[#071B70] truncate">Canada</span>
                          </div>
                          <span className="font-mono-tag text-[9.5px] font-semibold text-[#087CCB] shrink-0">EST • MST</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Delivery Architecture Strip (Animated Vector Conduit + Live Deliverable Preview) */}
                  <div className="relative pt-3 border-t border-slate-200/90 space-y-3">
                    {/* 4 Interactive Service & Model Tabs */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        {
                          id: 'web' as const,
                          title: 'Web Design & Dev',
                          sub: 'Popular • E-Comm',
                          icon: Code2,
                          activeBg: 'bg-[#FFF7ED]',
                          activeBorder: 'border-[#FF7900]',
                          iconStyle: 'bg-[#FF7900]/12 text-[#FF7900]',
                        },
                        {
                          id: 'squads' as const,
                          title: 'Dedicated Squads',
                          sub: 'SEO, Ads & Slack',
                          icon: Target,
                          activeBg: 'bg-[#EDF5FD]',
                          activeBorder: 'border-[#087CCB]',
                          iconStyle: 'bg-[#087CCB]/12 text-[#087CCB]',
                        },
                        {
                          id: 'growth' as const,
                          title: 'Growth Bundle',
                          sub: 'Turnkey Engine',
                          icon: TrendingUp,
                          activeBg: 'bg-[#ECFEFF]',
                          activeBorder: 'border-[#00BCEB]',
                          iconStyle: 'bg-[#00BCEB]/14 text-[#087CCB]',
                        },
                        {
                          id: 'hourly' as const,
                          title: 'Hourly Sprints',
                          sub: 'Pay-As-You-Go',
                          icon: Zap,
                          activeBg: 'bg-[#FEFCE8]',
                          activeBorder: 'border-[#FFC400]',
                          iconStyle: 'bg-[#FFC400]/22 text-[#071B70]',
                        },
                      ].map((tile) => {
                        const TileIcon = tile.icon;
                        const isActive = hdmRole === tile.id;
                        return (
                          <button
                            key={tile.id}
                            type="button"
                            onClick={() => setHdmRole(tile.id)}
                            onMouseEnter={() => setHdmRole(tile.id)}
                            className={`text-left rounded-xl p-2.5 transition-all duration-200 cursor-pointer border flex items-center gap-2 ${
                              isActive
                                ? `${tile.activeBg} ${tile.activeBorder} shadow-xs -translate-y-0.5`
                                : 'bg-white border-slate-200/90 hover:border-slate-300'
                            }`}
                          >
                            <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${tile.iconStyle}`}>
                              <TileIcon className="w-3.5 h-3.5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-display font-bold text-[11.5px] text-[#071B70] truncate">
                                {tile.title}
                              </span>
                              <span className="block font-mono-tag text-[9px] font-semibold text-slate-500 truncate">
                                {tile.sub}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Live Deliverable & Sync Lane */}
                    <div className="relative rounded-2xl bg-white/95 border border-slate-200/90 px-4 py-3 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded-md bg-[#071B70] text-[#FFC400] font-mono-tag text-[9.5px] font-bold tracking-wider uppercase shrink-0">
                          {activeHdmDetail.badge}
                        </span>
                        <span className="font-mono-tag text-[10.5px] font-semibold text-slate-600 truncate">
                          {activeHdmDetail.cadence}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeHdmDetail.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/90 text-[11px] font-semibold text-[#071B70]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#FF7900] shrink-0" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Chapter 02 — Marketing Copilot (60% Interactive Pipeline Left, 40% Text Right) */}
            <ScrollReveal delay={80}>
              <div className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-center">
                {/* 60% Interactive Growth Pipeline — Marketing Copilot */}
                <div className="lg:col-span-6 order-2 lg:order-1 relative py-2 sm:py-4">
                  {/* Desktop Connecting SVG Flow Streams Behind Crisp UI Nodes */}
                  <svg
                    viewBox="0 0 640 310"
                    className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none select-none"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="cpBeamBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00BCEB" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#087CCB" />
                      </linearGradient>
                      <linearGradient id="cpBeamGreen" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#087CCB" />
                        <stop offset="100%" stopColor="#25D366" />
                      </linearGradient>
                      <linearGradient id="cpBeamGold" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#087CCB" />
                        <stop offset="100%" stopColor="#FFC400" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Meridian Guide */}
                    <circle cx="304" cy="148" r="118" stroke="#E2E8F0" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="3 6" />

                    {/* Left Inputs -> Center Engine */}
                    <path d="M168 88 C220 88, 222 148, 256 148" stroke="#E2E8F0" strokeWidth="2" />
                    <path
                      d="M168 88 C220 88, 222 148, 256 148"
                      stroke="url(#cpBeamBlue)"
                      strokeWidth={copilotNode === 'seo' ? '3' : '1.8'}
                      strokeOpacity={copilotNode === 'seo' ? '1' : '0.45'}
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />
                    <path d="M168 208 C220 208, 222 148, 256 148" stroke="#E2E8F0" strokeWidth="2" />
                    <path
                      d="M168 208 C220 208, 222 148, 256 148"
                      stroke="url(#cpBeamBlue)"
                      strokeWidth={copilotNode === 'ads' ? '3' : '1.8'}
                      strokeOpacity={copilotNode === 'ads' ? '1' : '0.45'}
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />

                    {/* Center Engine -> Right Outcomes */}
                    <path d="M352 142 C400 142, 404 52, 444 52" stroke="#E2E8F0" strokeWidth="2" />
                    <path
                      d="M352 142 C400 142, 404 52, 444 52"
                      stroke="url(#cpBeamGreen)"
                      strokeWidth={copilotNode === 'web' ? '3' : '1.6'}
                      strokeOpacity={copilotNode === 'web' ? '1' : '0.45'}
                      strokeDasharray="12 12"
                      className="animate-beam-flow"
                    />
                    <path d="M352 148 L444 148" stroke="#E2E8F0" strokeWidth="2" />
                    <path
                      d="M352 148 L444 148"
                      stroke="url(#cpBeamBlue)"
                      strokeWidth={copilotNode === 'social' ? '3' : '1.6'}
                      strokeOpacity={copilotNode === 'social' ? '1' : '0.45'}
                      strokeDasharray="12 12"
                      className="animate-beam-flow"
                    />
                    <path d="M352 154 C400 154, 404 246, 444 246" stroke="#E2E8F0" strokeWidth="2" />
                    <path
                      d="M352 154 C400 154, 404 246, 444 246"
                      stroke="url(#cpBeamGold)"
                      strokeWidth={copilotNode === 'ads' ? '2.8' : '2'}
                      strokeDasharray="12 12"
                      className="animate-beam-flow"
                    />

                    {/* Live Traveling Data Pulses */}
                    <circle r="3.5" fill="#00BCEB" opacity={copilotNode === 'seo' ? 1 : 0.45}>
                      <animateMotion dur="1.7s" repeatCount="indefinite" path="M168 88 C220 88, 222 148, 256 148" />
                    </circle>
                    <circle r="3.5" fill="#087CCB" opacity={copilotNode === 'ads' ? 1 : 0.45}>
                      <animateMotion dur="1.8s" repeatCount="indefinite" path="M168 208 C220 208, 222 148, 256 148" />
                    </circle>
                    <circle r="3.5" fill="#25D366" opacity={copilotNode === 'web' ? 1 : 0.4}>
                      <animateMotion dur="1.6s" repeatCount="indefinite" path="M352 142 C400 142, 404 52, 444 52" />
                    </circle>
                    <circle r="3.5" fill="#087CCB" opacity={copilotNode === 'social' ? 1 : 0.4}>
                      <animateMotion dur="1.5s" repeatCount="indefinite" path="M352 148 L444 148" />
                    </circle>
                    <circle r="3.5" fill="#FFC400" opacity="0.9">
                      <animateMotion dur="1.9s" repeatCount="indefinite" path="M352 154 C400 154, 404 246, 444 246" />
                    </circle>
                  </svg>

                  {/* Crisp Interactive HTML Layer */}
                  <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[1fr_auto_1.22fr] gap-4 sm:gap-3.5 items-center min-h-[290px]">
                    {/* Left: Search & Paid Demand Services */}
                    <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
                      <button
                        type="button"
                        onClick={() => setCopilotNode('seo')}
                        onMouseEnter={() => setCopilotNode('seo')}
                        className={`text-left rounded-2xl p-3.5 transition-all duration-200 cursor-pointer border backdrop-blur-sm ${
                          copilotNode === 'seo'
                            ? 'bg-[#EDF5FD]/95 border-[#00BCEB] shadow-[0_12px_28px_-10px_rgba(0,188,235,0.28)] -translate-y-0.5'
                            : 'bg-white/95 border-slate-200/90 shadow-xs hover:border-[#00BCEB]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-display font-bold text-xs sm:text-[13px] text-[#071B70]">
                            SEO &amp; Local Maps
                          </span>
                          <span className="relative flex h-2.5 w-2.5 shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00BCEB] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00BCEB]" />
                          </span>
                        </div>
                        <p className="font-mono-tag text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          Rank #1 in India
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCopilotNode('ads')}
                        onMouseEnter={() => setCopilotNode('ads')}
                        className={`text-left rounded-2xl p-3.5 transition-all duration-200 cursor-pointer border backdrop-blur-sm ${
                          copilotNode === 'ads'
                            ? 'bg-[#EDF5FD]/95 border-[#087CCB] shadow-[0_12px_28px_-10px_rgba(8,124,203,0.28)] -translate-y-0.5'
                            : 'bg-white/95 border-slate-200/90 shadow-xs hover:border-[#087CCB]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-display font-bold text-xs sm:text-[13px] text-[#071B70]">
                            Google &amp; Meta Ads
                          </span>
                          <div className="flex items-end gap-0.5 h-3.5 shrink-0">
                            <span className="w-1 h-2 rounded-full bg-[#087CCB] animate-bar-pulse" />
                            <span className="w-1 h-3.5 rounded-full bg-[#00BCEB] animate-bar-pulse" style={{ animationDelay: '0.25s' }} />
                            <span className="w-1 h-2.5 rounded-full bg-[#087CCB] animate-bar-pulse" style={{ animationDelay: '0.5s' }} />
                            <span className="w-1 h-3.5 rounded-full bg-[#FFC400] animate-bar-pulse" style={{ animationDelay: '0.75s' }} />
                          </div>
                        </div>
                        <p className="font-mono-tag text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          CAPI • Amazon PPC
                        </p>
                      </button>
                    </div>

                    {/* Center: COPILOT Core */}
                    <div className="flex flex-col items-center justify-center py-2 px-1">
                      <div className="relative flex items-center justify-center w-36 h-36">
                        <svg viewBox="0 0 144 144" className="absolute inset-0 w-full h-full pointer-events-none" fill="none">
                          <circle
                            cx="72"
                            cy="72"
                            r="68"
                            stroke="#087CCB"
                            strokeOpacity="0.28"
                            strokeWidth="1.2"
                            strokeDasharray="14 8 4 8"
                            className="animate-orbit-slow"
                          />
                          <circle
                            cx="72"
                            cy="72"
                            r="58"
                            stroke="#FFC400"
                            strokeOpacity="0.72"
                            strokeWidth="2"
                            strokeDasharray="24 44 12 44"
                            strokeLinecap="round"
                            className="animate-orbit-reverse"
                          />
                        </svg>

                        <div className="relative w-[94px] h-[94px] rounded-full bg-linear-to-br from-[#1238B8] via-[#071B70] to-[#040D3B] shadow-[0_18px_36px_-10px_rgba(7,27,112,0.5)] border border-[#00BCEB]/30 flex flex-col items-center justify-center text-center">
                          <Sparkles className="w-3.5 h-3.5 text-[#FFC400] mb-0.5" />
                          <span className="font-display font-extrabold text-xs tracking-wider text-white leading-tight">
                            COPILOT
                          </span>
                          <span className="font-mono-tag text-[9.5px] font-bold text-[#00BCEB] mt-0.5 tabular-nums">
                            10 Practices
                          </span>
                        </div>
                      </div>

                      <div className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#087CCB]/35 shadow-xs whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                        <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-[#071B70]">
                          India Market
                        </span>
                      </div>
                    </div>

                    {/* Right: Engineering, Social & Commerce Scale Services */}
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => setCopilotNode('web')}
                        onMouseEnter={() => setCopilotNode('web')}
                        className={`w-full text-left rounded-2xl p-3.5 transition-all duration-200 cursor-pointer border backdrop-blur-sm ${
                          copilotNode === 'web'
                            ? 'bg-[#ECFDF5]/95 border-[#25D366] shadow-[0_12px_28px_-10px_rgba(37,211,102,0.3)] -translate-y-0.5'
                            : 'bg-white/95 border-[#25D366]/40 shadow-xs hover:border-[#25D366]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#25D366]/15 text-[#15803D] font-mono-tag text-[9.5px] font-bold uppercase tracking-wider">
                            Next.js 15
                          </span>
                          <Code2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                        </div>
                        <div className="font-display font-bold text-xs sm:text-[13px] text-[#071B70]">
                          Website Development
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          &lt;0.9s Web Engineering SLA
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCopilotNode('social')}
                        onMouseEnter={() => setCopilotNode('social')}
                        className={`w-full text-left rounded-2xl p-3.5 transition-all duration-200 cursor-pointer border backdrop-blur-sm ${
                          copilotNode === 'social'
                            ? 'bg-[#EDF5FD]/95 border-[#087CCB] shadow-[0_12px_28px_-10px_rgba(8,124,203,0.28)] -translate-y-0.5'
                            : 'bg-white/95 border-[#087CCB]/35 shadow-xs hover:border-[#087CCB]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-display font-bold text-xs sm:text-[13px] text-[#071B70]">
                            Social &amp; LinkedIn B2B
                          </span>
                          <Share2 className="w-3.5 h-3.5 text-[#087CCB] shrink-0" />
                        </div>
                        <p className="text-[11px] text-slate-500 mb-2">Reels • Creative Branding</p>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full w-4/5 rounded-full bg-linear-to-r from-[#087CCB] to-[#00BCEB]" />
                        </div>
                      </button>

                      <div className="rounded-2xl p-3.5 bg-[#071B70] text-white shadow-[0_14px_30px_-10px_rgba(7,27,112,0.45)] flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC400] shrink-0" />
                            <span className="font-display font-bold text-xs sm:text-[13px] whitespace-nowrap">
                              D2C &amp; Amazon Scale
                            </span>
                          </div>
                          <p className="font-mono-tag text-[10px] text-[#00BCEB] font-semibold mt-0.5">
                            6.8X Peak ROAS • 50+ Brands
                          </p>
                        </div>
                        <div className="flex items-end gap-1 h-5 shrink-0">
                          <span className="w-1.5 h-2.5 rounded-sm bg-[#087CCB]" />
                          <span className="w-1.5 h-3.5 rounded-sm bg-[#00BCEB]" />
                          <span className="w-1.5 h-5 rounded-sm bg-[#FFC400]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 40% Copy Column */}
                <div className="lg:col-span-4 order-1 lg:order-2 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display font-black text-3xl sm:text-4xl text-[#087CCB]/25 tabular-nums leading-none">
                      02
                    </span>
                    <span className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#087CCB]">
                      {BUSINESS_VERTICALS[1].tag}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071B70] tracking-tight">
                      {BUSINESS_VERTICALS[1].name}
                    </h3>
                    <p className="font-display font-semibold text-sm sm:text-base text-[#071B70] leading-snug">
                      {BUSINESS_VERTICALS[1].storyHook}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {BUSINESS_VERTICALS[1].summary}
                  </p>

                  {/* Interactive Capability Selectors */}
                  <div className="space-y-2.5 pt-0.5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                      {COPILOT_NODES.map((node) => {
                        const isSelected = copilotNode === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setCopilotNode(node.id)}
                            onMouseEnter={() => setCopilotNode(node.id)}
                            className={`inline-flex items-center gap-1.5 py-0.5 border-b-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#087CCB] text-[#071B70] font-bold'
                                : 'border-transparent text-slate-500 hover:text-[#071B70] font-medium'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform ${
                                isSelected ? 'bg-[#087CCB] scale-125' : 'bg-slate-300'
                              }`}
                            />
                            <span>{node.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="border-l-2 border-[#087CCB]/45 pl-3 text-xs text-[#071B70] font-medium leading-relaxed min-h-[2.4rem] flex items-center">
                      {activeCopilotDetail.detail}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href={BUSINESS_VERTICALS[1].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 hover:border-[#087CCB] text-xs font-bold text-[#071B70] hover:text-[#087CCB] shadow-2xs transition-colors group"
                    >
                      <span>Visit {BUSINESS_VERTICALS[1].domain}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#087CCB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Minimal Ecosystem Thread */}
          <div className="pt-5 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono-tag">
            <span className="text-slate-400 uppercase tracking-wider">
              Global &amp; Indian Footprint
            </span>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <span className="text-[#071B70] font-bold">NovaSpark Core</span>
              <span className="text-slate-300">→</span>
              <a
                href="https://www.hiredesimarketer.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7900] hover:underline font-bold"
              >
                HDM (USA • AU • CA)
              </a>
              <span className="text-slate-300">→</span>
              <a
                href="https://marketingcopilot.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#087CCB] hover:underline font-bold"
              >
                Marketing Copilot (India)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3 — AGENCY THESIS (CLEAN 2-COLUMN VISUAL EDITORIAL)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-4/3 rounded-2xl border border-slate-200/90 p-1.5 sm:p-2 bg-white shadow-[0_18px_40px_-14px_rgba(7,27,112,0.12)] overflow-hidden">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-100">
                  <Image
                    src="/images/team_office.jpg"
                    alt="NovaSpark Agency Collaboration"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 520px"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
                  Agency Philosophy
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[2.65rem] text-[#071B70] tracking-tight leading-[1.1]">
                  More Than Marketing.{' '}
                  <span className="text-[#087CCB]">A Smarter Way to Grow.</span>
                </h2>
              </div>

              <p className="text-slate-600 text-sm sm:text-lg leading-relaxed">
                Most agencies operate in disconnected silos: creative teams design visuals without understanding unit economics, while media buyers run ads without understanding brand positioning. At <strong className="text-[#071B70] font-semibold">NovaSpark</strong>, we unify strategy, creativity, technology, and performance into one accountable system.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-1">
                <div className="rounded-xl bg-[#F7F9FC] border border-slate-200/90 p-4 sm:p-5 space-y-1.5 hover:border-[#087CCB]/40 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B70]">
                    <CheckCircle2 className="w-4 h-4 text-[#087CCB] shrink-0" />
                    <span>Full-Funnel Ownership</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    From high-intent search capture and brand storytelling to landing UX and customer retention.
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F9FC] border border-slate-200/90 p-4 sm:p-5 space-y-1.5 hover:border-[#087CCB]/40 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071B70]">
                    <CheckCircle2 className="w-4 h-4 text-[#087CCB] shrink-0" />
                    <span>Audited Performance</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Zero vanity reporting. Real revenue, verified CAC compression, and first-party attribution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4 — CONNECTED ECOSYSTEM (REFINED 2x3 BENTO GRID)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-[#F7F9FC] border-b border-slate-200" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-9">
            <div className="space-y-1.5">
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block">
                Full-Stack Capabilities
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                One Connected Ecosystem.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-xl">
                Six integrated disciplines engineered to capture demand, convert traffic, and compound revenue.
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white border border-slate-200 shadow-2xs text-[11px] sm:text-xs font-mono-tag self-start lg:self-auto">
              <span className="text-[#071B70] font-bold">01 Attract</span>
              <span className="text-slate-300">→</span>
              <span className="text-[#087CCB] font-bold">02 Convert</span>
              <span className="text-slate-300">→</span>
              <span className="text-[#FF7900] font-bold">03 Compound</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {CORE_SERVICES_ECOSYSTEM.map((service) => {
              const IconComp = service.icon;
              return (
                <Link
                  key={service.id}
                  href={service.href}
                  className="card-tactile p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4 group relative overflow-hidden"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ backgroundColor: service.accent }}
                  />

                  <span className="font-display font-black text-3xl sm:text-4xl text-slate-100 group-hover:text-slate-200/80 transition-colors absolute top-3.5 right-4 select-none pointer-events-none tabular-nums">
                    {service.num}
                  </span>

                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between gap-3 pr-9">
                      <div className="w-9 h-9 rounded-xl bg-[#F0F7FF] border border-[#087CCB]/15 flex items-center justify-center group-hover:bg-[#071B70] group-hover:border-[#071B70] transition-colors shrink-0">
                        <IconComp
                          className="w-4 h-4 transition-colors group-hover:text-[#FFC400]"
                          style={{ color: service.accent }}
                        />
                      </div>
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EDF5FD] text-[#071B70] border border-[#087CCB]/15">
                        {service.metric}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-base sm:text-lg text-[#071B70] group-hover:text-[#087CCB] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1 line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#071B70] group-hover:text-[#087CCB] relative z-10">
                    <span className="truncate pr-2">Explore {service.title}</span>
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-100 group-hover:bg-[#071B70] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <span className="sr-only">Search Engine Optimization</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 5 — THE NOVASPARK GROWTH JOURNEY
         ═══════════════════════════════════════════════════════════ */}
      <GrowthJourney />

      {/* ═══════════════════════════════════════════════════════════
          SECTION 6 — WHY NOVASPARK (INTERACTIVE COMPARISON APPROACH)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-9">
            <div>
              <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] block mb-1">
                The NovaSpark Difference
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Why Ambitious Brands Choose Us.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Select a principle to compare standard agency execution against the NovaSpark operating standard.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            {/* Left: Interactive 01-06 Principle Selector */}
            <div className="lg:col-span-5 divide-y divide-slate-200/80 border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-xs">
              {DIFFERENTIATORS.map((item, idx) => {
                const IconComp = item.icon;
                const isActive = idx === activeDiffIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveDiffIdx(idx)}
                    onMouseEnter={() => setActiveDiffIdx(idx)}
                    className={`w-full text-left px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#071B70] text-white'
                        : 'bg-white text-[#071B70] hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono-tag text-xs font-bold tabular-nums ${
                          isActive ? 'text-[#FFC400]' : 'text-[#087CCB]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base truncate">
                        {item.title}
                      </span>
                    </div>
                    <IconComp
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#00BCEB]' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Rich Comparison & Standard Detail Panel */}
            <div className="lg:col-span-7">
              <div className="card-tactile p-5 sm:p-7 space-y-4 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-slate-100">
                  <span className="font-mono-tag text-xs font-bold uppercase tracking-wider text-[#087CCB]">
                    Principle {activeDiff.step} / 06
                  </span>
                  <span className="font-mono-tag text-[11px] sm:text-xs font-bold text-[#071B70] bg-[#FFC400]/25 px-3 py-1 rounded-full">
                    {activeDiff.guarantee}
                  </span>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="font-display font-extrabold text-xl sm:text-3xl text-[#071B70]">
                    {activeDiff.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {activeDiff.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-1">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Typical Agency
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {activeDiff.traditional}
                    </p>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#071B70] text-white border border-[#071B70] space-y-1.5 shadow-md">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FFC400] shrink-0" />
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-[#00BCEB]">
                        NovaSpark Standard
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                      {activeDiff.novaspark}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 7 — CASE STUDIES (TACTILE EDITORIAL PORTFOLIO)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-9 gap-3 sm:gap-4">
            <div>
              <span className="font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold block mb-1">
                Selected Case Studies
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Growth Stories. Real Impact.
              </h2>
            </div>

            <Link href="/case-studies" className="btn-secondary group self-start md:self-auto">
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#087CCB] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Featured Case Study */}
          <div className="card-tactile p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-9 items-center mb-5 sm:mb-7">
            <Link
              href={`/case-studies/${featuredStudy.slug}`}
              className="lg:col-span-7 relative aspect-16/10 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 group block"
            >
              <Image
                src={featuredStudy.image}
                alt={featuredStudy.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 680px"
              />
            </Link>

            <div className="lg:col-span-5 space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#071B70] text-[#FFC400]">
                  Featured
                </span>
                <span className="text-[11px] sm:text-xs font-mono-tag uppercase tracking-wider text-[#087CCB] font-semibold">
                  {featuredStudy.industry} • {featuredStudy.category}
                </span>
              </div>

              <div>
                <div className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">
                  {featuredStudy.client}
                </div>
                <h3 className="font-display font-extrabold text-lg sm:text-2xl lg:text-[1.65rem] text-[#071B70] leading-snug">
                  {featuredStudy.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-base leading-relaxed mt-2">
                  {featuredStudy.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl bg-[#F7F9FC] border border-slate-200/80 tabular-nums">
                {featuredStudy.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display font-black text-base sm:text-xl text-[#071B70]">{m.value}</div>
                    <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>

              <Link
                href={`/case-studies/${featuredStudy.slug}`}
                className="btn-primary group w-full sm:w-auto justify-center"
              >
                <span>View Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Supporting Case Studies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {supportingStudies.map((project) => (
              <div key={project.slug} className="card-tactile p-4 sm:p-5 space-y-3.5 group flex flex-col justify-between">
                <div className="space-y-3">
                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="relative aspect-16/9 sm:aspect-16/10 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 block"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 580px"
                    />
                  </Link>

                  <div className="space-y-1">
                    <div className="text-[11px] sm:text-xs font-mono-tag uppercase tracking-wider text-[#087CCB] font-semibold">
                      {project.industry} • {project.category}
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-xl text-[#071B70] group-hover:text-[#087CCB] transition-colors leading-snug">
                      <Link href={`/case-studies/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-100 tabular-nums">
                  <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <span className="font-display font-extrabold text-sm sm:text-base text-[#071B70]">{m.value}</span>
                        <span className="text-[11px] sm:text-xs text-slate-500 ml-1">{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B70] hover:text-[#087CCB]"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 8 — INDUSTRIES (SLEEK SECTOR DIRECTORY)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-[#F7F9FC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-9 gap-3 sm:gap-4">
            <div>
              <span className="font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold block mb-1">
                Vertical Playbooks
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Industries We Specialize In.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Sector-specific growth architectures built around the purchase cycles of each vertical.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {INDUSTRIES.map((ind) => (
              <div key={ind.title} className="card-tactile overflow-hidden group flex flex-col justify-between">
                <div>
                  <div className="relative aspect-16/9 w-full bg-slate-200 overflow-hidden">
                    <Image
                      src={ind.image}
                      alt={ind.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  <div className="p-4 sm:p-5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono-tag text-[10px] sm:text-[11px]">
                      <span className="font-medium text-[#087CCB] truncate">{ind.challenge}</span>
                      <span className="font-bold text-[#071B70] bg-[#FFC400]/30 px-2 py-0.5 rounded-full shrink-0 tabular-nums">
                        {ind.metric}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#071B70]">{ind.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ind.desc}</p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-3.5 pt-2.5 border-t border-slate-100">
                  <Link
                    href={`/contact?service=${encodeURIComponent(ind.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087CCB] hover:text-[#071B70] transition-colors"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 9 — LEADERSHIP (COHESIVE TACTILE PORTRAIT CARDS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-white border-t border-slate-200" id="team">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-9 gap-3 sm:gap-4">
            <div>
              <span className="font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold block mb-1">
                Leadership
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Meet the Minds Powering Your Growth.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Dedicated operators leading every engagement from thesis to execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {AGENCY_TEAM.map((member) => (
              <div key={member.name} className="card-tactile overflow-hidden group flex flex-col h-full">
                <div className="relative aspect-16/10 sm:aspect-4/3 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#071B70]">
                          {member.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#087CCB] mt-0.5">
                          {member.role}
                        </p>
                      </div>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] sm:text-xs font-mono-tag text-slate-600 hover:text-white hover:bg-[#071B70] bg-slate-100 px-2.5 py-1 rounded-full transition-colors shrink-0"
                        aria-label={`${member.name} LinkedIn Profile`}
                      >
                        in ↗
                      </a>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-0.5">{member.bio}</p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 text-[11px] sm:text-xs text-slate-500 font-medium">
                    {member.dept}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 10 — CLIENT TESTIMONIALS (HIGH-CONTRAST EDITORIAL)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-[#F7F9FC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
            <div>
              <span className="font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold block mb-1">
                Client Proof
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Verified Client Voices.
              </h2>
            </div>
            <span className="font-mono-tag text-xs text-slate-500">
              Select a partner story below
            </span>
          </div>

          <div className="rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_24px_54px_-14px_rgba(7,27,112,0.28)] border border-[#071B70]/15">
            <div className="lg:col-span-5 relative min-h-[190px] sm:min-h-[220px] lg:min-h-[280px] bg-slate-100 overflow-hidden">
              <Image
                src={activeTestimonial.image}
                alt={activeTestimonial.company}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>

            <div className="lg:col-span-7 bg-gradient-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-dark opacity-35 pointer-events-none" />
              <div className="space-y-3 sm:space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#00BCEB]" />
                  <span className="font-mono-tag text-[11px] sm:text-xs font-bold text-[#071B70] bg-[#FFC400] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full tabular-nums">
                    {activeTestimonial.metric}
                  </span>
                </div>

                <blockquote className="font-display font-semibold text-base sm:text-xl text-white leading-relaxed">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-3.5 border-t border-white/10 relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-white">
                    {activeTestimonial.author}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    {activeTestimonial.role},{' '}
                    <span className="font-semibold text-[#00BCEB]">{activeTestimonial.company}</span>
                  </div>
                </div>

                <div className="bg-white/95 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-white/20 shrink-0">
                  <div className="relative h-5 w-20 sm:h-6 sm:w-24">
                    <Image
                      src={activeTestimonial.logo}
                      alt={`${activeTestimonial.company} logo`}
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {TESTIMONIALS.map((t, idx) => {
              const isSelected = idx === activeTestimonialIdx;
              return (
                <button
                  key={t.company}
                  type="button"
                  onClick={() => setActiveTestimonialIdx(idx)}
                  className={`text-left p-3.5 sm:p-4 rounded-xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-white border-[#071B70] ring-1 ring-[#071B70]/20 shadow-sm'
                      : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="relative h-5 w-20">
                      <Image
                        src={t.logo}
                        alt={t.company}
                        fill
                        sizes="80px"
                        className="object-contain object-left"
                      />
                    </div>
                    <span className="font-mono-tag text-[10px] font-bold text-[#087CCB] tabular-nums">
                      {t.metric}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-2 text-[11px] font-bold text-[#071B70]">
                    {t.author} <span className="font-normal text-slate-400">• {t.company}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 11 — INSIGHTS & PERSPECTIVES (TACTILE PUBLICATION)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-9 gap-3 sm:gap-4">
            <div>
              <span className="font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold block mb-1">
                Growth Intelligence &amp; Playbooks
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Insights &amp; Perspectives.
              </h2>
            </div>

            <Link href="/services" className="btn-secondary group self-start md:self-auto">
              <span>Explore Playbooks</span>
              <ArrowRight className="w-4 h-4 text-[#087CCB] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
            <article className="lg:col-span-7 card-tactile p-4 sm:p-6 group space-y-3.5 flex flex-col justify-between">
              <div className="space-y-3">
                <Link
                  href="/contact"
                  className="relative aspect-16/9 sm:aspect-16/10 w-full rounded-xl overflow-hidden bg-slate-100 block"
                >
                  <Image
                    src={ARTICLES[0].image}
                    alt={ARTICLES[0].title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 680px"
                  />
                </Link>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tag text-slate-500">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EDF5FD] text-[#087CCB] font-bold uppercase text-[10px]">
                    {ARTICLES[0].category}
                  </span>
                  <span>{ARTICLES[0].date}</span>
                  <span>•</span>
                  <span>{ARTICLES[0].readTime}</span>
                </div>
                <h3 className="font-display font-extrabold text-lg sm:text-2xl text-[#071B70] group-hover:text-[#087CCB] transition-colors leading-snug">
                  <Link href="/contact">{ARTICLES[0].title}</Link>
                </h3>
                <p className="text-slate-600 text-xs sm:text-base leading-relaxed">{ARTICLES[0].desc}</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#071B70] hover:text-[#087CCB] pt-2.5 border-t border-slate-100"
              >
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
              {ARTICLES.slice(1).map((art) => (
                <article
                  key={art.title}
                  className="card-tactile p-4 sm:p-5 group space-y-2.5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <Link
                      href="/contact"
                      className="relative aspect-16/9 w-full rounded-xl overflow-hidden bg-slate-100 block"
                    >
                      <Image
                        src={art.image}
                        alt={art.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 440px"
                      />
                    </Link>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tag text-slate-500">
                      <span className="px-2 py-0.5 rounded-full bg-[#EDF5FD] text-[#087CCB] font-bold uppercase text-[10px]">
                        {art.category}
                      </span>
                      <span>{art.date}</span>
                      <span>•</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#071B70] group-hover:text-[#087CCB] transition-colors leading-snug">
                      <Link href="/contact">{art.title}</Link>
                    </h3>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B70] hover:text-[#087CCB] pt-2 border-t border-slate-100"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 12 — FAQ (TACTILE ACCORDION — COLLAPSED BY DEFAULT)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-[#F7F9FC] border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 text-center sm:text-left">
            <span className="font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold block mb-1">
              Common Questions
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
              Frequently Asked Questions.
            </h2>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className={`rounded-xl border bg-white px-4 py-3 sm:px-5 sm:py-3.5 transition-colors ${
                    isOpen ? 'border-[#087CCB]/50 shadow-sm' : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left flex items-center justify-between gap-3 sm:gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087CCB] rounded-lg py-0.5 cursor-pointer group"
                  >
                    <span
                      className={`font-display font-bold text-sm sm:text-base transition-colors ${
                        isOpen ? 'text-[#087CCB]' : 'text-[#071B70] group-hover:text-[#087CCB]'
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#071B70] text-white'
                          : 'bg-[#F7F9FC] border border-slate-200 text-slate-500 group-hover:border-[#071B70]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 pt-2.5' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden pr-4 sm:pr-6 text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 13 — PRE-FOOTER EXECUTIVE CTA (DARK ROYAL NAVY)
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white p-6 sm:p-10 lg:p-14 overflow-hidden border border-white/10 shadow-[0_28px_60px_-16px_rgba(7,27,112,0.45)]">
            <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
            <div className="absolute -top-24 right-1/4 w-[340px] h-[340px] bg-[#00BCEB]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
              <div className="space-y-3 sm:space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono-tag text-[10px] sm:text-[11px] uppercase tracking-widest text-[#00BCEB] bg-white/[0.08] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-[#FFC400]" />
                  <span>Ready to grow your business online?</span>
                </div>

                <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.08]">
                  Ready to Turn Your Ambition Into Growth?
                </h2>

                <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                  Let&apos;s build a smarter digital strategy that compounds revenue and lowers your acquisition cost.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link href="/contact" className="btn-gold group justify-center">
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 min-h-[3.125rem] px-7 py-3 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.14] text-white font-display text-sm font-semibold transition-colors"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
