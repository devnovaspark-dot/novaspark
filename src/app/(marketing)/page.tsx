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
    label: 'Flexible Sprints',
    badge: 'ON-DEMAND PODS',
    cadence: 'Zero Lock-In Terms',
    detail: 'Rapid on-demand execution sprints for paid ad builds, technical SEO audits, creative edits, and high-converting landing pages.',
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
    storyHook: 'Your embedded remote growth department—inside your Slack, tools, and timezones.',
    summary:
      'Built for scaling businesses across the USA, Australia, and Canada who need cohesive engineering, performance media, and creative output without slow hiring cycles or agency bloat.',
    points: ['Web Design & Dev', 'Dedicated Squads', 'Turnkey & On-Demand'],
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
      <section className="relative pt-6 pb-10 sm:pt-9 sm:pb-14 lg:pt-14 lg:pb-18 bg-hero-mesh border-b border-slate-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle opacity-65 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <ScrollReveal delay={40}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#087CCB] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#087CCB]" />
                  </span>
                  <span className="font-mono-tag text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#071B70]">
                    Your Business, Our Strategy
                  </span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h1 className="font-display font-black text-[2rem] sm:text-5xl lg:text-[3.55rem] text-[#071B70] tracking-tight leading-[1.06]">
                  Turn Digital Attention{' '}
                  <span className="bg-linear-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB] bg-clip-text text-transparent block sm:inline">
                    Into Business Growth.
                  </span>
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
                <div className="pt-5 border-t border-slate-200/80 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg tabular-nums">
                  <div className="space-y-0.5">
                    <div className="font-display font-black text-xl sm:text-2xl text-[#071B70]">100%</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Audited Real Data</div>
                  </div>
                  <div className="space-y-0.5 border-l border-slate-200/70 pl-3 sm:pl-5">
                    <div className="font-display font-black text-xl sm:text-2xl text-[#087CCB]">3.8X</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Average Client ROAS</div>
                  </div>
                  <div className="space-y-0.5 border-l border-slate-200/70 pl-3 sm:pl-5">
                    <div className="font-display font-black text-xl sm:text-2xl text-[#071B70]">+240%</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Average Revenue Lift</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 relative">
              <ScrollReveal delay={150} direction="left" className="w-full relative z-10">
                <div className="relative rounded-3xl border border-slate-200/90 bg-white/90 p-2 sm:p-2.5 shadow-[0_32px_72px_-18px_rgba(7,27,112,0.18)] ring-1 ring-[#071B70]/5">
                  <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden bg-slate-100">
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5 lg:gap-0 lg:divide-x divide-slate-200/80 tabular-nums">
            {AGENCY_METRICS_HIGHLIGHTS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-3.5 sm:p-0 rounded-2xl sm:rounded-none bg-[#F7F9FC] sm:bg-transparent border border-slate-200/70 sm:border-0 transition-colors ${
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3.5 text-center">
          <span className="font-mono-tag text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Trusted by ambitious brands across India
          </span>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee items-center">
            {[...AGENCY_CLIENT_LOGOS, ...AGENCY_CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center justify-center mx-3.5 sm:mx-6 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 shadow-2xs shrink-0 hover:bg-white hover:border-[#087CCB]/40 hover:shadow-xs transition-all group"
              >
                <div className="relative h-7 w-24 sm:h-8 sm:w-28 opacity-90 group-hover:opacity-100 transition-opacity">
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

                  {/* Core HDM Pillars */}
                  <ul className="space-y-1.5 text-xs text-slate-700 pt-0.5">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7900] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-[#071B70]">3·5·7 Execution Pods:</strong> Pre-vetted SEOs, Meta &amp; Google buyers, Reels editors, and Shopify/Next.js engineers operating exclusively for your brand.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7900] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-[#071B70]">Real-Time Timezone Overlap:</strong> Daily Slack standups and 15-minute response SLAs synced cleanly across EST, PST, MST, and AEST.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7900] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-[#071B70]">7-Day Turnkey Launch:</strong> Senior-governed workflows integrated directly into your stack with adaptable month-to-month terms.
                      </span>
                    </li>
                  </ul>

                  {/* Interactive Service & Model Selectors */}
                  <div className="space-y-2.5 pt-0.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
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

                {/* 60% Realistic Interactive Workspace & Global Bridge — HDM */}
                <div className="lg:col-span-6 space-y-4">
                  <svg
                    viewBox="0 0 640 305"
                    className="w-full h-auto select-none"
                    fill="none"
                    role="img"
                    aria-label="Hire Desi Marketer Global Execution Workspace and Timezone Sync"
                  >
                    <defs>
                      <filter id="hdmWinShadow" x="-8%" y="-8%" width="118%" height="126%">
                        <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#071B70" floodOpacity="0.11" />
                      </filter>
                      <filter id="hdmFloatShadow" x="-12%" y="-12%" width="124%" height="132%">
                        <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#071B70" floodOpacity="0.12" />
                      </filter>
                      <linearGradient id="hdmSidebarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0A248F" />
                        <stop offset="100%" stopColor="#041046" />
                      </linearGradient>
                      <linearGradient id="hdmChartFill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FF7900" stopOpacity="0.26" />
                        <stop offset="100%" stopColor="#FF7900" stopOpacity="0.01" />
                      </linearGradient>
                      <linearGradient id="hdmCableOrange" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FF7900" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#FF7900" />
                      </linearGradient>
                      <linearGradient id="hdmCableBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#087CCB" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#087CCB" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Architectural Backdrop Arcs */}
                    <circle cx="515" cy="150" r="112" stroke="#E2E8F0" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="3 6" />
                    <circle cx="515" cy="150" r="76" stroke="#CBD5E1" strokeOpacity="0.55" strokeWidth="1" />

                    {/* Clean Fiber Conduits Linking Workspace Edge (x=394) Directly to Timezone Hubs (x=462) — Zero Text Overlap */}
                    <path d="M394 114 C428 114, 424 62, 462 62" stroke="#E2E8F0" strokeWidth="2.5" />
                    <path
                      d="M394 114 C428 114, 424 62, 462 62"
                      stroke="url(#hdmCableOrange)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />
                    <path d="M394 148 L462 148" stroke="#E2E8F0" strokeWidth="2.5" />
                    <path
                      d="M394 148 L462 148"
                      stroke="#FFC400"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />
                    <path d="M394 182 C428 182, 424 234, 462 234" stroke="#E2E8F0" strokeWidth="2.5" />
                    <path
                      d="M394 182 C428 182, 424 234, 462 234"
                      stroke="url(#hdmCableBlue)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />

                    {/* Traveling Live Sync Signals */}
                    <circle r="3.5" fill="#FF7900">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path="M394 114 C428 114, 424 62, 462 62" />
                    </circle>
                    <circle r="3.5" fill="#FFC400">
                      <animateMotion dur="2s" repeatCount="indefinite" path="M394 148 L462 148" />
                    </circle>
                    <circle r="3.5" fill="#087CCB">
                      <animateMotion dur="1.9s" repeatCount="indefinite" path="M394 182 C428 182, 424 234, 462 234" />
                    </circle>

                    {/* REALISTIC PRIMARY WORKSPACE WINDOW */}
                    <g filter="url(#hdmWinShadow)">
                      <rect x="12" y="18" width="382" height="248" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />

                      {/* Window Top Chrome Bar */}
                      <path d="M12 34 C12 25.2 19.2 18 28 18 H378 C386.8 18 394 25.2 394 34 V48 H12 V34 Z" fill="#F8FAFC" />
                      <line x1="12" y1="48" x2="394" y2="48" stroke="#E2E8F0" strokeWidth="1" />
                      <circle cx="30" cy="33" r="4.2" fill="#FF5F57" />
                      <circle cx="44" cy="33" r="4.2" fill="#FEBC2E" />
                      <circle cx="58" cy="33" r="4.2" fill="#28C840" />

                      {/* Address Bar */}
                      <rect x="86" y="24" width="218" height="18" rx="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                      <circle cx="97" cy="33" r="2.8" fill="#22C55E" />
                      <text x="106" y="36.2" fill="#475569" fontSize="9.2" fontWeight="600" fontFamily="monospace">
                        hiredesimarketer.com/ops
                      </text>

                      {/* Royal Navy App Sidebar */}
                      <path d="M12 48 H114 V266 H28 C19.2 266 12 258.8 12 250 V48 Z" fill="url(#hdmSidebarGrad)" />
                      <text x="24" y="72" fill="#FFC400" fontSize="10.5" fontWeight="800" fontFamily="monospace">
                        HDM OPS
                      </text>
                      <text x="24" y="85" fill="#94A3B8" fontSize="8.5" fontWeight="600" fontFamily="system-ui, sans-serif">
                        Embedded Dept.
                      </text>

                      {/* Interactive Sidebar Nav Items Syncing with State */}
                      <g onClick={() => setHdmRole('web')} onMouseEnter={() => setHdmRole('web')} className="cursor-pointer">
                        <rect
                          x="20"
                          y="100"
                          width="86"
                          height="24"
                          rx="7"
                          fill={hdmRole === 'web' ? '#FFFFFF' : 'transparent'}
                          fillOpacity={hdmRole === 'web' ? '0.14' : '0'}
                        />
                        <circle cx="30" cy="112" r="3" fill={hdmRole === 'web' ? '#FFC400' : '#64748B'} />
                        <text x="39" y="115" fill={hdmRole === 'web' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                          Web &amp; Dev
                        </text>
                      </g>

                      <g onClick={() => setHdmRole('squads')} onMouseEnter={() => setHdmRole('squads')} className="cursor-pointer">
                        <rect
                          x="20"
                          y="128"
                          width="86"
                          height="24"
                          rx="7"
                          fill={hdmRole === 'squads' ? '#FFFFFF' : 'transparent'}
                          fillOpacity={hdmRole === 'squads' ? '0.14' : '0'}
                        />
                        <circle cx="30" cy="140" r="3" fill={hdmRole === 'squads' ? '#00BCEB' : '#64748B'} />
                        <text x="39" y="143" fill={hdmRole === 'squads' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                          Squads 3·5·7
                        </text>
                      </g>

                      <g onClick={() => setHdmRole('growth')} onMouseEnter={() => setHdmRole('growth')} className="cursor-pointer">
                        <rect
                          x="20"
                          y="156"
                          width="86"
                          height="24"
                          rx="7"
                          fill={hdmRole === 'growth' ? '#FFFFFF' : 'transparent'}
                          fillOpacity={hdmRole === 'growth' ? '0.14' : '0'}
                        />
                        <circle cx="30" cy="168" r="3" fill={hdmRole === 'growth' ? '#FF7900' : '#64748B'} />
                        <text x="39" y="171" fill={hdmRole === 'growth' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                          Growth Pack
                        </text>
                      </g>

                      <g onClick={() => setHdmRole('hourly')} onMouseEnter={() => setHdmRole('hourly')} className="cursor-pointer">
                        <rect
                          x="20"
                          y="184"
                          width="86"
                          height="24"
                          rx="7"
                          fill={hdmRole === 'hourly' ? '#FFFFFF' : 'transparent'}
                          fillOpacity={hdmRole === 'hourly' ? '0.14' : '0'}
                        />
                        <circle cx="30" cy="196" r="3" fill={hdmRole === 'hourly' ? '#22C55E' : '#64748B'} />
                        <text x="39" y="199" fill={hdmRole === 'hourly' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                          Flex Sprints
                        </text>
                      </g>

                      {/* Sidebar Bottom Status */}
                      <rect x="20" y="228" width="86" height="24" rx="8" fill="#0F172A" fillOpacity="0.45" />
                      <circle cx="31" cy="240" r="3" fill="#22C55E" />
                      <text x="40" y="243" fill="#E2E8F0" fontSize="8.5" fontWeight="700" fontFamily="monospace">
                        7-DAY LAUNCH
                      </text>

                      {/* Main App Canvas: Top KPI Row */}
                      <rect x="128" y="62" width="80" height="44" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
                      <text x="137" y="79" fill="#64748B" fontSize="8" fontWeight="700" fontFamily="monospace">
                        ONBOARDING
                      </text>
                      <text x="137" y="96" fill="#071B70" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        7 Days
                      </text>

                      <rect x="216" y="62" width="80" height="44" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
                      <text x="225" y="79" fill="#64748B" fontSize="8" fontWeight="700" fontFamily="monospace">
                        SQUAD SYNC
                      </text>
                      <text x="225" y="96" fill="#FF7900" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        15-Min SLA
                      </text>

                      <rect x="304" y="62" width="76" height="44" rx="10" fill="#EDF5FD" stroke="#087CCB" strokeOpacity="0.3" strokeWidth="1" />
                      <text x="313" y="79" fill="#087CCB" fontSize="8" fontWeight="700" fontFamily="monospace">
                        LOCK-IN
                      </text>
                      <text x="313" y="96" fill="#071B70" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        Flexible
                      </text>

                      {/* Main App Canvas: Realistic Velocity Area Chart */}
                      <rect x="128" y="116" width="252" height="98" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                      <text x="140" y="133" fill="#071B70" fontSize="9.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        Cross-Border Campaign Output
                      </text>
                      <text x="368" y="133" textAnchor="end" fill="#16A34A" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                        +42% VELOCITY
                      </text>

                      {/* Grid hairlines */}
                      <line x1="140" y1="154" x2="368" y2="154" stroke="#F1F5F9" strokeWidth="1" />
                      <line x1="140" y1="176" x2="368" y2="176" stroke="#F1F5F9" strokeWidth="1" />
                      <line x1="140" y1="198" x2="368" y2="198" stroke="#F1F5F9" strokeWidth="1" />

                      {/* Area Gradient Under Curve */}
                      <path
                        d="M140 198 L140 190 C176 188, 206 174, 240 168 C274 162, 310 144, 368 139 L368 198 Z"
                        fill="url(#hdmChartFill)"
                      />
                      <path
                        d="M140 190 C176 188, 206 174, 240 168 C274 162, 310 144, 368 139"
                        stroke="#FF7900"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle r="4" fill="#FF7900" stroke="#FFFFFF" strokeWidth="1.5">
                        <animateMotion
                          dur="3.2s"
                          repeatCount="indefinite"
                          path="M140 190 C176 188, 206 174, 240 168 C274 162, 310 144, 368 139"
                        />
                      </circle>

                      {/* Bottom Specialist Roster Avatars inside App (Cleanly Left of Floating Slack Card) */}
                      <circle cx="140" cy="238" r="10.5" fill="#071B70" />
                      <text x="140" y="241" textAnchor="middle" fill="#FFC400" fontSize="7.5" fontWeight="800" fontFamily="monospace">WD</text>
                      <circle cx="159" cy="238" r="10.5" fill="#087CCB" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text x="159" y="241" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="monospace">SEO</text>
                      <circle cx="178" cy="238" r="10.5" fill="#FF7900" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text x="178" y="241" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="monospace">ADS</text>
                      <text x="196" y="241" fill="#475569" fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                        Vetted Pod
                      </text>
                    </g>

                    {/* FLOATING SLACK CHANNEL OVERLAY CARD (Shifted right so zero overlap with Vetted Pod) */}
                    <g filter="url(#hdmFloatShadow)">
                      <rect x="262" y="216" width="158" height="74" rx="13" fill="#071B70" stroke="#1E3A8A" strokeWidth="1" />
                      <circle cx="278" cy="235" r="4" fill="#22C55E" />
                      <text x="288" y="238" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        #growth-squad
                      </text>
                      <rect x="378" y="227" width="32" height="14" rx="7" fill="#22C55E" fillOpacity="0.2" />
                      <text x="394" y="236.5" textAnchor="middle" fill="#4ADE80" fontSize="7.5" fontWeight="800" fontFamily="monospace">
                        LIVE
                      </text>
                      <rect x="274" y="250" width="134" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
                      <rect x="274" y="250" width="96" height="10" rx="5" fill="#FF7900" />
                      <text x="274" y="276" fill="#CBD5E1" fontSize="8.5" fontWeight="600" fontFamily="monospace">
                        Daily Standup • Shipped
                      </text>
                    </g>

                    {/* ANCHORED DESTINATION MARKET HUBS (Right Column — Zero Floating Overlap) */}
                    <g filter="url(#hdmFloatShadow)">
                      <rect x="462" y="34" width="164" height="56" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
                      <circle cx="480" cy="62" r="5" fill="#FF7900" />
                      <circle cx="480" cy="62" r="10" stroke="#FF7900" strokeOpacity="0.4" strokeWidth="1.2" className="animate-beacon-ripple" />
                      <text x="496" y="57" fill="#071B70" fontSize="11.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        USA Teams
                      </text>
                      <text x="496" y="72" fill="#FF7900" fontSize="8.8" fontWeight="700" fontFamily="monospace">
                        EST • PST SYNC
                      </text>
                    </g>

                    <g filter="url(#hdmFloatShadow)">
                      <rect x="462" y="120" width="164" height="56" rx="14" fill="#071B70" />
                      <circle cx="480" cy="148" r="5" fill="#FFC400" />
                      <circle cx="480" cy="148" r="10" stroke="#FFC400" strokeOpacity="0.55" strokeWidth="1.2" className="animate-beacon-ripple" style={{ animationDelay: '0.6s' }} />
                      <text x="496" y="143" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        Australia
                      </text>
                      <text x="496" y="158" fill="#FFC400" fontSize="8.8" fontWeight="700" fontFamily="monospace">
                        AEST OVERLAP
                      </text>
                    </g>

                    <g filter="url(#hdmFloatShadow)">
                      <rect x="462" y="206" width="164" height="56" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
                      <circle cx="480" cy="234" r="5" fill="#087CCB" />
                      <circle cx="480" cy="234" r="10" stroke="#087CCB" strokeOpacity="0.4" strokeWidth="1.2" className="animate-beacon-ripple" style={{ animationDelay: '1.2s' }} />
                      <text x="496" y="229" fill="#071B70" fontSize="11.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                        Canada
                      </text>
                      <text x="496" y="244" fill="#087CCB" fontSize="8.8" fontWeight="700" fontFamily="monospace">
                        EST • MST SYNC
                      </text>
                    </g>
                  </svg>

                  {/* Interactive Service & Model Tabs + Dynamic Deliverables */}
                  <div className="space-y-2.5">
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
                          title: 'Flexible Sprints',
                          sub: 'On-Demand Queue',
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

                    <div className="rounded-2xl bg-white/95 border border-slate-200/90 px-4 py-2.5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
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

            {/* Chapter 02 — Marketing Copilot (60% Realistic Interactive Growth Console Left, 40% Text Right) */}
            <ScrollReveal delay={80}>
              <div className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-center">
                {/* 60% Realistic Growth Command Console SVG — Marketing Copilot */}
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <svg
                    viewBox="0 0 640 315"
                    className="w-full h-auto select-none"
                    fill="none"
                    role="img"
                    aria-label="Marketing Copilot India Full-Stack Growth Command Console"
                  >
                    <defs>
                      <filter id="cpWinShadow" x="-8%" y="-8%" width="118%" height="126%">
                        <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#071B70" floodOpacity="0.11" />
                      </filter>
                      <filter id="cpFloatShadow" x="-12%" y="-12%" width="124%" height="132%">
                        <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#071B70" floodOpacity="0.12" />
                      </filter>
                      <linearGradient id="cpRoasArea" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#087CCB" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#087CCB" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Architectural Backdrop Arc */}
                    <circle cx="320" cy="158" r="142" stroke="#E2E8F0" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="3 6" />

                    {/* MAIN BROWSER WORKSPACE MOCKUP */}
                    <g filter="url(#cpWinShadow)">
                      <rect x="26" y="16" width="564" height="260" rx="18" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />

                      {/* Browser Chrome Top Bar */}
                      <path d="M26 34 C26 24.1 34.1 16 44 16 H572 C581.9 16 590 24.1 590 34 V48 H26 V34 Z" fill="#F8FAFC" />
                      <line x1="26" y1="48" x2="590" y2="48" stroke="#E2E8F0" strokeWidth="1" />
                      <circle cx="46" cy="32" r="4.2" fill="#FF5F57" />
                      <circle cx="60" cy="32" r="4.2" fill="#FEBC2E" />
                      <circle cx="74" cy="32" r="4.2" fill="#28C840" />

                      {/* URL Bar */}
                      <rect x="128" y="23" width="290" height="19" rx="9.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                      <circle cx="140" cy="32.5" r="3" fill="#25D366" />
                      <text x="150" y="36" fill="#475569" fontSize="9.5" fontWeight="600" fontFamily="monospace">
                        marketingcopilot.in • India Market Command
                      </text>

                      {/* Header Market Pill */}
                      <rect x="466" y="23" width="110" height="19" rx="9.5" fill="#EDF5FD" stroke="#087CCB" strokeOpacity="0.3" strokeWidth="1" />
                      <circle cx="478" cy="32.5" r="2.8" fill="#087CCB" />
                      <text x="486" y="35.8" fill="#071B70" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                        10 PRACTICES
                      </text>

                      {/* INTERACTIVE PANEL 1: SEO & Local Maps (Google #1 Card) */}
                      <g
                        onClick={() => setCopilotNode('seo')}
                        onMouseEnter={() => setCopilotNode('seo')}
                        className="cursor-pointer"
                      >
                        <rect
                          x="44"
                          y="64"
                          width="254"
                          height="92"
                          rx="13"
                          fill={copilotNode === 'seo' ? '#EDF5FD' : '#F8FAFC'}
                          stroke={copilotNode === 'seo' ? '#087CCB' : '#E2E8F0'}
                          strokeWidth={copilotNode === 'seo' ? '1.8' : '1.1'}
                        />
                        <rect x="58" y="77" width="66" height="16" rx="8" fill="#087CCB" fillOpacity="0.14" />
                        <text x="91" y="88" textAnchor="middle" fill="#087CCB" fontSize="8" fontWeight="800" fontFamily="monospace">
                          GOOGLE #1
                        </text>
                        <text x="284" y="88" textAnchor="end" fill="#16A34A" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                          3-PACK LIVE
                        </text>
                        <text x="58" y="110" fill="#071B70" fontSize="12" fontWeight="800" fontFamily="system-ui, sans-serif">
                          SEO &amp; Local Maps
                        </text>
                        <text x="58" y="125" fill="#64748B" fontSize="9.2" fontWeight="500" fontFamily="system-ui, sans-serif">
                          Pan-India High-Intent Search Authority
                        </text>
                        {/* Organic Rank Spark Bars */}
                        <rect x="58" y="138" width="42" height="5" rx="2.5" fill="#CBD5E1" />
                        <rect x="106" y="138" width="68" height="5" rx="2.5" fill="#00BCEB" />
                        <rect x="180" y="138" width="96" height="5" rx="2.5" fill="#087CCB" />
                      </g>

                      {/* INTERACTIVE PANEL 2: Website Development (<0.9s Next.js Speed Meter) */}
                      <g
                        onClick={() => setCopilotNode('web')}
                        onMouseEnter={() => setCopilotNode('web')}
                        className="cursor-pointer"
                      >
                        <rect
                          x="312"
                          y="64"
                          width="260"
                          height="92"
                          rx="13"
                          fill={copilotNode === 'web' ? '#ECFDF5' : '#F8FAFC'}
                          stroke={copilotNode === 'web' ? '#25D366' : '#E2E8F0'}
                          strokeWidth={copilotNode === 'web' ? '1.8' : '1.1'}
                        />
                        {/* Realistic Core Web Vitals Ring */}
                        <circle cx="352" cy="110" r="24" stroke="#E2E8F0" strokeWidth="5" />
                        <circle
                          cx="352"
                          cy="110"
                          r="24"
                          stroke="#16A34A"
                          strokeWidth="5"
                          strokeDasharray="138 151"
                          strokeLinecap="round"
                        />
                        <text x="352" y="114" textAnchor="middle" fill="#071B70" fontSize="11.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                          99+
                        </text>

                        <rect x="392" y="77" width="66" height="16" rx="8" fill="#25D366" fillOpacity="0.16" />
                        <text x="425" y="88" textAnchor="middle" fill="#15803D" fontSize="8" fontWeight="800" fontFamily="monospace">
                          NEXT.JS 15
                        </text>
                        <text x="392" y="111" fill="#071B70" fontSize="12" fontWeight="800" fontFamily="system-ui, sans-serif">
                          Website Development
                        </text>
                        <text x="392" y="126" fill="#64748B" fontSize="9.2" fontWeight="500" fontFamily="system-ui, sans-serif">
                          &lt;0.9s Engineering SLA • CRO
                        </text>
                      </g>

                      {/* INTERACTIVE PANEL 3: Google, Meta & Amazon Ads Area Chart */}
                      <g
                        onClick={() => setCopilotNode('ads')}
                        onMouseEnter={() => setCopilotNode('ads')}
                        className="cursor-pointer"
                      >
                        <rect
                          x="44"
                          y="168"
                          width="336"
                          height="92"
                          rx="13"
                          fill={copilotNode === 'ads' ? '#EDF5FD' : '#FFFFFF'}
                          stroke={copilotNode === 'ads' ? '#087CCB' : '#E2E8F0'}
                          strokeWidth={copilotNode === 'ads' ? '1.8' : '1.1'}
                        />
                        <text x="60" y="188" fill="#071B70" fontSize="11.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                          Google &amp; Meta Ads
                        </text>
                        <text x="60" y="202" fill="#64748B" fontSize="8.8" fontWeight="600" fontFamily="monospace">
                          CAPI • LINKEDIN B2B • AMAZON PPC
                        </text>

                        <rect x="292" y="178" width="74" height="18" rx="9" fill="#071B70" />
                        <text x="329" y="190" textAnchor="middle" fill="#FFC400" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                          6.8X ROAS
                        </text>

                        {/* Smooth ROAS Trajectory */}
                        <path
                          d="M60 248 L60 242 C110 239, 152 228, 200 222 C248 216, 300 202, 364 198 L364 248 Z"
                          fill="url(#cpRoasArea)"
                        />
                        <path
                          d="M60 242 C110 239, 152 228, 200 222 C248 216, 300 202, 364 198"
                          stroke="#087CCB"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        <circle r="4" fill="#00BCEB" stroke="#071B70" strokeWidth="1.5">
                          <animateMotion
                            dur="2.8s"
                            repeatCount="indefinite"
                            path="M60 242 C110 239, 152 228, 200 222 C248 216, 300 202, 364 198"
                          />
                        </circle>
                      </g>

                      {/* INTERACTIVE PANEL 4: Social, Reels & Commerce Scale */}
                      <g
                        onClick={() => setCopilotNode('social')}
                        onMouseEnter={() => setCopilotNode('social')}
                        className="cursor-pointer"
                      >
                        <rect
                          x="392"
                          y="168"
                          width="180"
                          height="92"
                          rx="13"
                          fill={copilotNode === 'social' ? '#0A248F' : '#071B70'}
                          stroke={copilotNode === 'social' ? '#00BCEB' : '#071B70'}
                          strokeWidth="1.6"
                        />
                        <text x="408" y="190" fill="#FFC400" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                          COMMERCE &amp; REELS
                        </text>
                        <text x="408" y="210" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                          50+ Indian Brands
                        </text>
                        <text x="408" y="225" fill="#94A3B8" fontSize="8.8" fontWeight="600" fontFamily="system-ui, sans-serif">
                          D2C Scale &amp; Branding
                        </text>
                        {/* Equalizer Bars */}
                        <rect x="408" y="238" width="7" height="11" rx="2" fill="#087CCB" className="animate-bar-pulse" />
                        <rect x="419" y="233" width="7" height="16" rx="2" fill="#00BCEB" className="animate-bar-pulse" style={{ animationDelay: '0.25s' }} />
                        <rect x="430" y="236" width="7" height="13" rx="2" fill="#087CCB" className="animate-bar-pulse" style={{ animationDelay: '0.5s' }} />
                        <rect x="441" y="230" width="7" height="19" rx="2" fill="#FFC400" className="animate-bar-pulse" style={{ animationDelay: '0.75s' }} />
                        <text x="458" y="246" fill="#00BCEB" fontSize="8.2" fontWeight="800" fontFamily="monospace">
                          FULL-STACK
                        </text>
                      </g>
                    </g>

                    {/* FLOATING INDIA MARKET BADGE */}
                    <g filter="url(#cpFloatShadow)">
                      <rect x="462" y="256" width="150" height="36" rx="18" fill="#FFFFFF" stroke="#087CCB" strokeOpacity="0.4" strokeWidth="1.2" />
                      <circle cx="481" cy="274" r="4.5" fill="#25D366" />
                      <circle cx="481" cy="274" r="9" stroke="#25D366" strokeOpacity="0.4" strokeWidth="1.2" className="animate-beacon-ripple" />
                      <text x="494" y="277.5" fill="#071B70" fontSize="10" fontWeight="800" fontFamily="monospace">
                        INDIA MARKET
                      </text>
                    </g>
                  </svg>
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
      <section className="py-10 sm:py-14 lg:py-18 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-4/3 rounded-3xl border border-slate-200/90 p-2 bg-white shadow-[0_24px_54px_-16px_rgba(7,27,112,0.14)] ring-1 ring-[#071B70]/5 overflow-hidden">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100">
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
                <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                  <span className="w-5 h-[2px] bg-[#087CCB]" />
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
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-4 sm:p-5 space-y-2 hover:bg-white hover:border-[#087CCB]/45 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#071B70]">
                    <span className="w-7 h-7 rounded-lg bg-[#087CCB]/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#087CCB]" />
                    </span>
                    <span>Full-Funnel Ownership</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    From high-intent search capture and brand storytelling to landing UX and customer retention.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-4 sm:p-5 space-y-2 hover:bg-white hover:border-[#087CCB]/45 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#071B70]">
                    <span className="w-7 h-7 rounded-lg bg-[#087CCB]/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#087CCB]" />
                    </span>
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
                    style={{ background: `linear-gradient(90deg, ${service.accent}, #00BCEB)` }}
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB] mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
            {/* Left: Modern Floating Pill-Row 01-06 Principle Selector */}
            <div className="lg:col-span-5 p-2 space-y-1 border border-slate-200/90 bg-white rounded-2xl shadow-xs">
              {DIFFERENTIATORS.map((item, idx) => {
                const IconComp = item.icon;
                const isActive = idx === activeDiffIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveDiffIdx(idx)}
                    onMouseEnter={() => setActiveDiffIdx(idx)}
                    className={`w-full text-left px-4 py-3 sm:px-4 sm:py-3.5 rounded-xl flex items-center justify-between gap-4 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-linear-to-r from-[#071B70] to-[#0B2A9E] text-white shadow-sm'
                        : 'bg-transparent text-[#071B70] hover:bg-slate-50'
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
                  <span className="font-mono-tag text-[11px] sm:text-xs font-bold text-[#071B70] bg-[#FFC400]/25 border border-[#FFC400]/40 px-3 py-1 rounded-full">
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
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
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
                  <div className="relative p-4 rounded-2xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white border border-[#00BCEB]/30 space-y-1.5 shadow-[0_14px_30px_-10px_rgba(7,27,112,0.45)] overflow-hidden">
                    <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
                    <div className="relative z-10 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FFC400] shrink-0" />
                      <span className="font-mono-tag text-[10px] font-bold uppercase tracking-wider text-[#00BCEB]">
                        NovaSpark Standard
                      </span>
                    </div>
                    <p className="relative z-10 text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
              <span className="inline-flex items-center gap-2 font-mono-tag text-xs text-[#087CCB] uppercase tracking-widest font-semibold mb-1.5">
                <span className="w-5 h-[2px] bg-[#087CCB]" />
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
          <div className="relative rounded-3xl bg-linear-to-br from-[#071B70] via-[#06165A] to-[#030A2E] text-white p-7 sm:p-11 lg:p-14 overflow-hidden border border-white/10 shadow-[0_32px_72px_-18px_rgba(7,27,112,0.5)]">
            <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
            <div className="absolute -top-28 right-1/4 w-[380px] h-[380px] bg-[#00BCEB]/18 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 left-12 w-[260px] h-[260px] bg-[#FFC400]/12 rounded-full blur-3xl pointer-events-none" />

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
