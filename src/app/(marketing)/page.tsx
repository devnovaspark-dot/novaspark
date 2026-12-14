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
    tag: 'Global markets • USA, Australia & Canada',
    marketLabel: 'International Teams • USA • Australia • Canada • UK',
    storyHook: 'A remote marketing and web team that works inside your Slack, your tools and your time zone.',
    summary:
      'Built for growing businesses in the USA, Australia and Canada that need web development, paid ads and creative work done well. You skip months of hiring and the cost of a large agency. Your team is made of vetted Indian marketers who join your standups and report where you already work.',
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
    storyHook: 'For Indian brands that want search, ads and their website handled by one team.',
    summary:
      "Marketing Copilot is NovaSpark's India arm. It covers SEO and Google Maps, Google and Meta ads, LinkedIn for B2B, Amazon ads, and websites that load in under a second. More than 50 Indian brands grow with it today.",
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
      'Paid ads on Google, Meta and other platforms, tracked with your own customer data. You lower the cost of each sale and put more money behind what works.',
    metric: '3.8X – 4.8X ROAS',
    icon: Zap,
    accent: '#087CCB',
    href: '/services#performance-marketing',
  },
  {
    num: '02',
    id: 'seo-aeo-geo',
    title: 'SEO, AEO & GEO',
    subtitle: 'Search Engine Optimization • Answer Engine • Generative Engine',
    description:
      'Rank on Google and get named in AI answers on Google AI Overviews, ChatGPT and Perplexity. AEO and GEO mean shaping your content so AI tools quote your brand.',
    metric: '+180% Organic Lift',
    icon: Search,
    accent: '#071B70',
    href: '/services#seo-aeo-geo',
  },
  {
    num: '03',
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    subtitle: 'Short-Form Video • Community • Creator UGC',
    description:
      'Build an audience that buys. Reels, creator collaborations and Instagram DM funnels turn followers into real enquiries.',
    metric: '+410% Organic Reach',
    icon: Share2,
    accent: '#FF7900',
    href: '/services#social-media-marketing',
  },
  {
    num: '04',
    id: 'content-marketing',
    title: 'Content Marketing',
    subtitle: 'Thought Leadership • Buyer Enablement • BOFU Assets',
    description:
      "Blogs, buying guides, comparison pages and whitepapers that answer your buyers' questions and keep bringing in leads long after they go live.",
    metric: '3.2X Pipeline Velocity',
    icon: FileText,
    accent: '#087CCB',
    href: '/services#content-marketing',
  },
  {
    num: '05',
    id: 'web-design-development',
    title: 'Web Design & Development',
    subtitle: 'Next.js Architecture • UI/UX Systems • CRO',
    description:
      'Websites that load in under a second, designed in Figma and built around one job: turning visitors into enquiries.',
    metric: '99+ Core Web Vitals',
    icon: Globe,
    accent: '#00BCEB',
    href: '/services#web-design-development',
  },
  {
    num: '06',
    id: 'amazon-marketing-ppc',
    title: 'Amazon Marketing & PPC',
    subtitle: 'Sponsored Ads • Amazon DSP • Buy Box Defense',
    description:
      'Amazon ads run with smart bidding, plus A+ content and storefronts that help your listings win the sale. ACOS is the share of sales you spend on ads, so lower is better.',
    metric: '-32% ACoS Reduction',
    icon: TrendingUp,
    accent: '#FFC400',
    href: '/services#amazon-marketing-ppc',
  },
];

const DIFFERENTIATORS = [
  {
    step: '01',
    icon: Compass,
    title: 'Strategy Before Execution',
    desc: "We don't spend a rupee on ads until we know your margins, your customer, and your numbers.",
    traditional: 'Starts posting and running ads in week one to look busy.',
    novaspark: 'Audits your unit economics first, then picks the channels.',
    guarantee: '90-Day Strategic Blueprint',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Creativity With Purpose',
    desc: 'Every ad, Reel, and page has a sales goal behind it.',
    traditional: 'Makes content that looks good and collects likes.',
    novaspark: 'Tests every creative against cost per lead and cost per sale.',
    guarantee: 'Conversion-Tested Creative',
  },
  {
    step: '03',
    icon: BarChart3,
    title: 'Data-Driven Decisions',
    desc: 'Budget follows tracked sales.',
    traditional: 'Decides from ad platform dashboards and gut feel.',
    novaspark: 'Sends sales data from your website straight to the ad platforms, so decisions rest on real purchases.',
    guarantee: 'Server-Side Attribution',
  },
  {
    step: '04',
    icon: Shield,
    title: 'Transparent Performance',
    desc: 'You see the same numbers we see.',
    traditional: 'Sends a monthly PDF full of impressions and clicks.',
    novaspark: 'Shares a live dashboard with revenue, cost per customer, and ROAS.',
    guarantee: '100% Asset Ownership',
  },
  {
    step: '05',
    icon: RefreshCw,
    title: 'Continuous Optimization',
    desc: 'Your campaigns get checked every week.',
    traditional: 'Sets up campaigns and looks at them once a month.',
    novaspark: 'Reviews and adjusts cost per customer and ROAS every week.',
    guarantee: 'Weekly Growth Sprints',
  },
  {
    step: '06',
    icon: Award,
    title: 'Senior Operator-Led',
    desc: 'Your growth plan is run by people with more than ten years of hands-on experience. It never gets passed to junior coordinators.',
    traditional: 'Pitches with senior partners, then hands your account to interns after signing.',
    novaspark: 'Senior strategists and engineers manage your roadmap themselves.',
    guarantee: 'Dedicated practice leads',
  },
];

const INDUSTRIES = [
  {
    title: 'E-Commerce & D2C Brands',
    challenge: 'Rising CAC & cart abandonment',
    desc: 'Product feeds and Performance Max campaigns that sell, tracking that sees every purchase, and repeat-buyer flows that keep growth profitable.',
    metric: '4.8X Avg ROAS',
    image: '/images/work_ecommerce.jpg',
  },
  {
    title: 'Luxury Home & Lifestyle',
    challenge: 'Positioning high-ticket craft nationally',
    desc: 'Search ads that catch buyers ready to spend, premium creative, and retargeting aimed at high-income shoppers.',
    metric: '+240% Revenue',
    image: '/images/work_fashion.jpg',
  },
  {
    title: 'Real Estate & Infrastructure',
    challenge: 'Unqualified lead volume',
    desc: 'Location-targeted search campaigns, premium project landing pages, and leads sent to your sales team the moment they come in.',
    metric: '480+ Leads/mo',
    image: '/images/work_realestate.jpg',
  },
  {
    title: 'Healthcare & Retail Clinics',
    challenge: 'Driving consistent local bookings',
    desc: 'Top-3 placement on Google Maps, a steady flow of new reviews, and ads that reach patients searching nearby.',
    metric: '+74% Footfall',
    image: '/images/work_healthcare.jpg',
  },
  {
    title: 'Fine Dining & Hospitality',
    challenge: 'Weekday occupancy & banquet bookings',
    desc: 'Food Reels that make people hungry, creator tasting campaigns, and direct booking funnels that skip the aggregator commission.',
    metric: '96% Occupancy',
    image: '/images/work_restaurant.jpg',
  },
  {
    title: 'EdTech & Professional Services',
    challenge: 'High-intent enrollment pipelines',
    desc: 'Search campaigns for people ready to enroll, webinar funnels, and automatic WhatsApp follow-ups that move leads to a call.',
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
    a: 'One senior team owns your strategy, creative, ads, and website, and all of it is measured against revenue. Most agencies split those jobs between teams that rarely talk. With us, the person planning your ads also knows your margins and your landing pages.',
  },
  {
    q: 'What is your typical engagement model and monthly budget?',
    a: 'Most clients work with us on a monthly retainer that covers the services they pick. The fee depends on how many channels we run and how much ad spend we manage. We share an exact quote after the free audit, once we know what your business needs.',
  },
  {
    q: 'How quickly can we expect to see measurable results from our campaigns?',
    a: 'Paid ads usually show early results within the first 2 to 4 weeks. SEO and content take longer, often 3 to 6 months, because rankings build over time. We share weekly numbers from day one, so you can watch progress instead of waiting for a monthly report.',
  },
  {
    q: 'How do you handle attribution after iOS tracking changes and cookie deprecation?',
    a: 'We send sales data straight from your website to Google and Meta, using tools like Meta CAPI and server-side tracking. That way the platforms still see your conversions when browsers and iPhones block cookies. Your ad budget then follows real purchases.',
  },
  {
    q: 'Do you require long-term lock-in contracts?',
    a: "No. We don't tie clients into long lock-in contracts. We'd rather earn the next month with results, and you can scale services up or down as your needs change.",
  },
  {
    q: 'Who will actually manage my marketing campaigns day to day?',
    a: "A senior strategist leads your account and works with dedicated specialists for each channel. You'll know their names, and you can reach them directly. Your account isn't handed off to junior staff after the contract is signed.",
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
                  Turn Online Attention{' '}
                  <span className="bg-linear-to-r from-[#071B70] via-[#087CCB] to-[#00BCEB] bg-clip-text text-transparent block sm:inline">
                    Into Paying Customers.
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={160}>
                <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  NovaSpark is a digital marketing agency in India that runs your ads, search, content, and website as one plan. Every channel reports to the same revenue numbers, so you can see what each rupee brings back.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={220}>
                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                  <Link href="/contact" className="btn-primary group justify-center">
                    <span>Get Your Growth Plan</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link href="/case-studies" className="btn-secondary group justify-center">
                    <span>See Our Work</span>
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
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 bg-[#F7F9FC] border-b border-slate-200" id="verticals">
        {/* Subtle Architectural Ambient Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage: 'radial-gradient(#CBD5E1 0.85px, transparent 0.85px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] bg-[#087CCB]/[0.06] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 -left-24 w-[380px] h-[380px] bg-[#FF7900]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Concise Prologue Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 sm:pb-10 border-b border-slate-200/90">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-[2px] bg-[#087CCB] shrink-0" />
                <span className="font-mono-tag text-xs font-semibold uppercase tracking-widest text-[#087CCB]">
                  Our Business Verticals
                </span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#071B70] tracking-tight leading-[1.08]">
                Two Brands.{' '}
                <span className="text-[#087CCB]">One Team Behind Both.</span>
              </h2>
            </div>

            <div className="space-y-3 max-w-md">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Hire Desi Marketer works with businesses in the <strong className="text-[#071B70] font-semibold">USA, Australia, and Canada</strong>. Marketing Copilot works with Indian brands across <strong className="text-[#071B70] font-semibold">10 marketing services</strong>. The same NovaSpark team and playbooks run both.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono-tag font-bold">
                <a
                  href="#vertical-hdm"
                  className="inline-flex items-center gap-1.5 text-[#071B70] hover:text-[#FF7900] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF7900]" />
                  <span>01 · HDM (Global)</span>
                </a>
                <span className="text-slate-300">/</span>
                <a
                  href="#vertical-copilot"
                  className="inline-flex items-center gap-1.5 text-[#071B70] hover:text-[#087CCB] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#087CCB]" />
                  <span>02 · Marketing Copilot (India)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Open Card-Free Vertical Chapters (60/40 Internal Split Each) */}
          <div className="divide-y divide-slate-200/90">
            {/* ═══════════════════════════════════════════════════════
                CHAPTER 01 — HIRE DESI MARKETER (HDM) [40% TEXT | 60% VISUAL]
               ═══════════════════════════════════════════════════════ */}
            <ScrollReveal>
              <div id="vertical-hdm" className="scroll-mt-24 py-12 sm:py-16 lg:py-18 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-center">
                {/* Left 40% — Open Editorial Narrative & Underline Tabs */}
                <div className="lg:col-span-4 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display font-black text-4xl sm:text-[2.75rem] text-[#FF7900]/28 tabular-nums leading-none">
                        01
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tag text-[10.5px] font-bold uppercase tracking-widest text-[#FF7900]">
                        <span className="w-4 h-[1.5px] bg-[#FF7900]/60" />
                        {BUSINESS_VERTICALS[0].tag}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tag text-[10.5px] font-bold text-[#071B70]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                      USA • AU • CA
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2rem] text-[#071B70] tracking-tight leading-[1.12]">
                      {BUSINESS_VERTICALS[0].name}
                    </h3>
                    <p className="text-sm font-semibold text-[#071B70]/90 leading-snug">
                      {BUSINESS_VERTICALS[0].storyHook}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {BUSINESS_VERTICALS[0].summary}
                    </p>
                  </div>

                  {/* Borderless Underline Role Tabs */}
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 text-xs">
                      {HDM_ROLES.map((role) => {
                        const isSelected = hdmRole === role.id;
                        return (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() => setHdmRole(role.id)}
                            onMouseEnter={() => setHdmRole(role.id)}
                            className={`relative inline-flex items-center gap-1.5 pb-2.5 transition-colors cursor-pointer ${
                              isSelected
                                ? 'text-[#071B70] font-bold'
                                : 'text-slate-500 hover:text-[#071B70] font-medium'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform ${
                                isSelected ? 'bg-[#FF7900] scale-125' : 'bg-slate-300'
                              }`}
                            />
                            <span>{role.label}</span>
                            {isSelected && (
                              <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[#FF7900] rounded-full" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <p className="border-l-2 border-[#FF7900] bg-linear-to-r from-[#FF7900]/[0.06] to-transparent py-2 pl-3.5 pr-2 rounded-r-lg text-xs sm:text-[13px] text-[#071B70] font-medium leading-relaxed min-h-[2.85rem] flex items-center">
                      {activeHdmDetail.detail}
                    </p>
                  </div>

                  {/* Proof Metrics Strip (Hairline Divided) + CTA */}
                  <div className="pt-2 space-y-5">
                    <div className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200/80 py-3">
                      <div className="pr-3">
                        <div className="font-display font-extrabold text-lg sm:text-xl text-[#071B70] tabular-nums leading-none">
                          7 Days
                        </div>
                        <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-500 mt-1">
                          Launch
                        </div>
                      </div>
                      <div className="px-3">
                        <div className="font-display font-extrabold text-lg sm:text-xl text-[#FF7900] tabular-nums leading-none">
                          15-Min
                        </div>
                        <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-500 mt-1">
                          Slack SLA
                        </div>
                      </div>
                      <div className="pl-3">
                        <div className="font-display font-extrabold text-lg sm:text-xl text-[#071B70] tabular-nums leading-none">
                          3·5·7
                        </div>
                        <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-500 mt-1">
                          Pod Sizes
                        </div>
                      </div>
                    </div>

                    <a
                      href={BUSINESS_VERTICALS[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold group w-full sm:w-auto !min-h-[2.85rem] !px-6 !py-2.5 !text-xs sm:!text-sm"
                    >
                      <span>Visit {BUSINESS_VERTICALS[0].domain}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Right 60% — Floating Global Ops Workspace SVG */}
                <div className="lg:col-span-6 relative">
                  <div className="absolute -inset-x-6 inset-y-4 bg-radial from-[#FF7900]/[0.09] via-[#00BCEB]/[0.06] to-transparent blur-2xl pointer-events-none" />
                  <svg
                    viewBox="0 0 640 264"
                    className="relative z-10 w-full h-auto select-none transition-transform duration-500 hover:-translate-y-1"
                    fill="none"
                    role="img"
                    aria-label="Hire Desi Marketer Global Execution Workspace and Timezone Sync"
                  >
                    <defs>
                      <filter id="hdmCardGlow" x="-8%" y="-8%" width="118%" height="126%">
                        <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#071B70" floodOpacity="0.12" />
                      </filter>
                      <linearGradient id="hdmVelocityArea" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FF7900" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#FF7900" stopOpacity="0.02" />
                      </linearGradient>
                      <linearGradient id="hdmLineWarm" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FF7900" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#FF7900" />
                      </linearGradient>
                      <linearGradient id="hdmLineCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#087CCB" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#00BCEB" />
                      </linearGradient>
                    </defs>

                    {/* Clean Fiber Conduits Linking Workspace Edge -> Timezone Hubs */}
                    <path d="M402 92 C436 92, 434 48, 470 48" stroke="#CBD5E1" strokeWidth="2" />
                    <path
                      d="M402 92 C436 92, 434 48, 470 48"
                      stroke="url(#hdmLineWarm)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />
                    <path d="M402 132 L470 132" stroke="#CBD5E1" strokeWidth="2" />
                    <path
                      d="M402 132 L470 132"
                      stroke="#FFC400"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />
                    <path d="M402 172 C436 172, 434 216, 470 216" stroke="#CBD5E1" strokeWidth="2" />
                    <path
                      d="M402 172 C436 172, 434 216, 470 216"
                      stroke="url(#hdmLineCyan)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="animate-beam-flow"
                    />

                        {/* Traveling Live Sync Signals */}
                        <circle r="3.5" fill="#FF7900">
                          <animateMotion dur="1.8s" repeatCount="indefinite" path="M402 92 C436 92, 434 48, 470 48" />
                        </circle>
                        <circle r="3.5" fill="#FFC400">
                          <animateMotion dur="2s" repeatCount="indefinite" path="M402 132 L470 132" />
                        </circle>
                        <circle r="3.5" fill="#00BCEB">
                          <animateMotion dur="1.9s" repeatCount="indefinite" path="M402 172 C436 172, 434 216, 470 216" />
                        </circle>

                        {/* Primary Workspace Window */}
                        <g filter="url(#hdmCardGlow)">
                          <rect x="6" y="10" width="396" height="244" rx="16" fill="#FFFFFF" />
                          <path d="M6 26 C6 17.2 13.2 10 22 10 H386 C394.8 10 402 17.2 402 26 V40 H6 V26 Z" fill="#F1F5F9" />
                          <circle cx="24" cy="25" r="4" fill="#FF5F57" />
                          <circle cx="38" cy="25" r="4" fill="#FEBC2E" />
                          <circle cx="52" cy="25" r="4" fill="#28C840" />
                          <rect x="86" y="16" width="224" height="18" rx="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                          <circle cx="97" cy="25" r="2.6" fill="#22C55E" />
                          <text x="106" y="28.2" fill="#475569" fontSize="9.2" fontWeight="600" fontFamily="monospace">
                            hiredesimarketer.com/ops
                          </text>

                          {/* Navy Sidebar */}
                          <path d="M6 40 H112 V254 H22 C13.2 254 6 246.8 6 238 V40 Z" fill="#041046" />
                          <text x="18" y="64" fill="#FFC400" fontSize="10.5" fontWeight="800" fontFamily="monospace">
                            HDM OPS
                          </text>
                          <text x="18" y="77" fill="#94A3B8" fontSize="8.2" fontWeight="600" fontFamily="system-ui, sans-serif">
                            Embedded Dept.
                          </text>

                          {/* Interactive Sidebar Nav Items */}
                          <g onClick={() => setHdmRole('web')} onMouseEnter={() => setHdmRole('web')} className="cursor-pointer">
                            <rect x="14" y="92" width="90" height="24" rx="7" fill={hdmRole === 'web' ? '#FFFFFF' : 'transparent'} fillOpacity={hdmRole === 'web' ? '0.16' : '0'} />
                            <circle cx="25" cy="104" r="3" fill={hdmRole === 'web' ? '#FFC400' : '#64748B'} />
                            <text x="34" y="107" fill={hdmRole === 'web' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                              Web &amp; Dev
                            </text>
                          </g>
                          <g onClick={() => setHdmRole('squads')} onMouseEnter={() => setHdmRole('squads')} className="cursor-pointer">
                            <rect x="14" y="120" width="90" height="24" rx="7" fill={hdmRole === 'squads' ? '#FFFFFF' : 'transparent'} fillOpacity={hdmRole === 'squads' ? '0.16' : '0'} />
                            <circle cx="25" cy="132" r="3" fill={hdmRole === 'squads' ? '#00BCEB' : '#64748B'} />
                            <text x="34" y="135" fill={hdmRole === 'squads' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                              Squads 3·5·7
                            </text>
                          </g>
                          <g onClick={() => setHdmRole('growth')} onMouseEnter={() => setHdmRole('growth')} className="cursor-pointer">
                            <rect x="14" y="148" width="90" height="24" rx="7" fill={hdmRole === 'growth' ? '#FFFFFF' : 'transparent'} fillOpacity={hdmRole === 'growth' ? '0.16' : '0'} />
                            <circle cx="25" cy="160" r="3" fill={hdmRole === 'growth' ? '#FF7900' : '#64748B'} />
                            <text x="34" y="163" fill={hdmRole === 'growth' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                              Growth Pack
                            </text>
                          </g>
                          <g onClick={() => setHdmRole('hourly')} onMouseEnter={() => setHdmRole('hourly')} className="cursor-pointer">
                            <rect x="14" y="176" width="90" height="24" rx="7" fill={hdmRole === 'hourly' ? '#FFFFFF' : 'transparent'} fillOpacity={hdmRole === 'hourly' ? '0.16' : '0'} />
                            <circle cx="25" cy="188" r="3" fill={hdmRole === 'hourly' ? '#22C55E' : '#64748B'} />
                            <text x="34" y="191" fill={hdmRole === 'hourly' ? '#FFFFFF' : '#CBD5E1'} fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                              Flex Sprints
                            </text>
                          </g>

                          <rect x="14" y="218" width="90" height="22" rx="7" fill="#0F172A" fillOpacity="0.6" />
                          <circle cx="25" cy="229" r="2.8" fill="#22C55E" />
                          <text x="33" y="232" fill="#E2E8F0" fontSize="8" fontWeight="700" fontFamily="monospace">
                            7-DAY LAUNCH
                          </text>

                          {/* KPI Row */}
                          <rect x="126" y="54" width="84" height="44" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
                          <text x="135" y="70" fill="#64748B" fontSize="7.8" fontWeight="700" fontFamily="monospace">
                            ONBOARDING
                          </text>
                          <text x="135" y="88" fill="#071B70" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                            7 Days
                          </text>

                          <rect x="218" y="54" width="84" height="44" rx="10" fill="#FFF7ED" stroke="#FF7900" strokeOpacity="0.3" strokeWidth="1" />
                          <text x="227" y="70" fill="#C2410C" fontSize="7.8" fontWeight="700" fontFamily="monospace">
                            SLACK SLA
                          </text>
                          <text x="227" y="88" fill="#FF7900" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                            15-Min
                          </text>

                          <rect x="310" y="54" width="78" height="44" rx="10" fill="#EDF5FD" stroke="#087CCB" strokeOpacity="0.28" strokeWidth="1" />
                          <text x="319" y="70" fill="#087CCB" fontSize="7.8" fontWeight="700" fontFamily="monospace">
                            TERMS
                          </text>
                          <text x="319" y="88" fill="#071B70" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                            Flexible
                          </text>

                          {/* Velocity Area Chart */}
                          <rect x="126" y="108" width="262" height="94" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                          <text x="138" y="125" fill="#071B70" fontSize="9.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                            Cross-Border Campaign Output
                          </text>
                          <text x="376" y="125" textAnchor="end" fill="#16A34A" fontSize="8.2" fontWeight="800" fontFamily="monospace">
                            +42% VELOCITY
                          </text>
                          <line x1="138" y1="146" x2="376" y2="146" stroke="#F1F5F9" strokeWidth="1" />
                          <line x1="138" y1="168" x2="376" y2="168" stroke="#F1F5F9" strokeWidth="1" />
                          <line x1="138" y1="188" x2="376" y2="188" stroke="#F1F5F9" strokeWidth="1" />
                          <path d="M138 188 L138 180 C176 178, 212 165, 248 159 C286 153, 322 137, 376 132 L376 188 Z" fill="url(#hdmVelocityArea)" />
                          <path d="M138 180 C176 178, 212 165, 248 159 C286 153, 322 137, 376 132" stroke="#FF7900" strokeWidth="2.4" strokeLinecap="round" />
                          <circle r="4" fill="#FF7900" stroke="#FFFFFF" strokeWidth="1.5">
                            <animateMotion dur="3.2s" repeatCount="indefinite" path="M138 180 C176 178, 212 165, 248 159 C286 153, 322 137, 376 132" />
                          </circle>

                          {/* Bottom Pod Bar */}
                          <circle cx="139" cy="227" r="10.5" fill="#071B70" />
                          <text x="139" y="230" textAnchor="middle" fill="#FFC400" fontSize="7.5" fontWeight="800" fontFamily="monospace">WD</text>
                          <circle cx="158" cy="227" r="10.5" fill="#087CCB" stroke="#FFFFFF" strokeWidth="1.5" />
                          <text x="158" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="monospace">SEO</text>
                          <circle cx="177" cy="227" r="10.5" fill="#FF7900" stroke="#FFFFFF" strokeWidth="1.5" />
                          <text x="177" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="monospace">ADS</text>
                          <text x="195" y="230" fill="#475569" fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">
                            Vetted Pod
                          </text>

                          <rect x="262" y="213" width="126" height="28" rx="9" fill="#071B70" />
                          <circle cx="276" cy="227" r="3.5" fill="#22C55E" />
                          <text x="285" y="230" fill="#FFFFFF" fontSize="8.8" fontWeight="700" fontFamily="system-ui, sans-serif">
                            #growth-squad
                          </text>
                          <text x="379" y="230" textAnchor="end" fill="#4ADE80" fontSize="7.5" fontWeight="800" fontFamily="monospace">
                            LIVE
                          </text>
                        </g>

                        {/* Destination Market Hubs (Right Column) */}
                        <g filter="url(#hdmCardGlow)">
                          <rect x="470" y="20" width="160" height="56" rx="14" fill="#FFFFFF" />
                          <circle cx="489" cy="48" r="5" fill="#FF7900" />
                          <circle cx="489" cy="48" r="10" stroke="#FF7900" strokeOpacity="0.45" strokeWidth="1.2" className="animate-beacon-ripple" />
                          <text x="506" y="44" fill="#071B70" fontSize="12" fontWeight="800" fontFamily="system-ui, sans-serif">
                            USA Teams
                          </text>
                          <text x="506" y="59" fill="#FF7900" fontSize="8.8" fontWeight="700" fontFamily="monospace">
                            EST • PST SYNC
                          </text>
                        </g>

                        <g filter="url(#hdmCardGlow)">
                          <rect x="470" y="104" width="160" height="56" rx="14" fill="#0D2A98" stroke="#FFC400" strokeOpacity="0.55" strokeWidth="1.2" />
                          <circle cx="489" cy="132" r="5" fill="#FFC400" />
                          <circle cx="489" cy="132" r="10" stroke="#FFC400" strokeOpacity="0.6" strokeWidth="1.2" className="animate-beacon-ripple" style={{ animationDelay: '0.6s' }} />
                          <text x="506" y="128" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="system-ui, sans-serif">
                            Australia
                          </text>
                          <text x="506" y="143" fill="#FFC400" fontSize="8.8" fontWeight="700" fontFamily="monospace">
                            AEST OVERLAP
                          </text>
                        </g>

                        <g filter="url(#hdmCardGlow)">
                          <rect x="470" y="188" width="160" height="56" rx="14" fill="#FFFFFF" />
                          <circle cx="489" cy="216" r="5" fill="#087CCB" />
                          <circle cx="489" cy="216" r="10" stroke="#087CCB" strokeOpacity="0.45" strokeWidth="1.2" className="animate-beacon-ripple" style={{ animationDelay: '1.2s' }} />
                          <text x="506" y="212" fill="#071B70" fontSize="12" fontWeight="800" fontFamily="system-ui, sans-serif">
                            Canada
                          </text>
                          <text x="506" y="227" fill="#087CCB" fontSize="8.8" fontWeight="700" fontFamily="monospace">
                            EST • MST SYNC
                          </text>
                        </g>
                      </svg>
                </div>
              </div>
            </ScrollReveal>

            {/* ═══════════════════════════════════════════════════════
                CHAPTER 02 — MARKETING COPILOT [60% VISUAL | 40% TEXT]
               ═══════════════════════════════════════════════════════ */}
            <ScrollReveal delay={80}>
              <div id="vertical-copilot" className="scroll-mt-24 py-12 sm:py-16 lg:py-18 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-center">
                {/* Left 60% — Floating India Full-Stack Growth Console SVG */}
                <div className="lg:col-span-6 order-2 lg:order-1 relative">
                  <div className="absolute -inset-x-6 inset-y-4 bg-radial from-[#087CCB]/[0.11] via-[#00BCEB]/[0.06] to-transparent blur-2xl pointer-events-none" />
                  <svg
                    viewBox="0 0 560 256"
                    className="relative z-10 w-full h-auto select-none transition-transform duration-500 hover:-translate-y-1"
                    fill="none"
                    role="img"
                    aria-label="Marketing Copilot India Full-Stack Growth Console"
                  >
                        <defs>
                          <filter id="cpCardGlow" x="-6%" y="-6%" width="114%" height="122%">
                            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#071B70" floodOpacity="0.08" />
                          </filter>
                          <linearGradient id="cpMiniRoas" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#087CCB" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#087CCB" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>

                        <g filter="url(#cpCardGlow)">
                          <rect x="4" y="4" width="552" height="248" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
                          <path d="M4 20 C4 11.2 11.2 4 20 4 H540 C548.8 4 556 11.2 556 20 V36 H4 V20 Z" fill="#F8FAFC" />
                          <line x1="4" y1="36" x2="556" y2="36" stroke="#E2E8F0" strokeWidth="1" />
                          <circle cx="23" cy="20" r="4" fill="#FF5F57" />
                          <circle cx="37" cy="20" r="4" fill="#FEBC2E" />
                          <circle cx="51" cy="20" r="4" fill="#28C840" />
                          <rect x="76" y="11" width="230" height="18" rx="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                          <circle cx="87" cy="20" r="2.6" fill="#22C55E" />
                          <text x="96" y="23.2" fill="#475569" fontSize="9.2" fontWeight="600" fontFamily="monospace">
                            marketingcopilot.in • India Hub
                          </text>
                          <rect x="458" y="11" width="82" height="18" rx="9" fill="#EDF5FD" />
                          <text x="499" y="23" textAnchor="middle" fill="#087CCB" fontSize="8.2" fontWeight="800" fontFamily="monospace">
                            10 PRACTICES
                          </text>

                          {/* 1. SEO & Local Maps */}
                          <g onClick={() => setCopilotNode('seo')} onMouseEnter={() => setCopilotNode('seo')} className="cursor-pointer">
                            <rect
                              x="18"
                              y="50"
                              width="256"
                              height="88"
                              rx="12"
                              fill={copilotNode === 'seo' ? '#EDF5FD' : '#F8FAFC'}
                              stroke={copilotNode === 'seo' ? '#087CCB' : '#E2E8F0'}
                              strokeWidth={copilotNode === 'seo' ? '1.8' : '1.1'}
                            />
                            <rect x="32" y="64" width="70" height="17" rx="8.5" fill="#087CCB" fillOpacity="0.14" />
                            <text x="67" y="75.5" textAnchor="middle" fill="#087CCB" fontSize="8.2" fontWeight="800" fontFamily="monospace">
                              GOOGLE #1
                            </text>
                            <text x="258" y="75.5" textAnchor="end" fill="#16A34A" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                              +188% ORG
                            </text>
                            <text x="32" y="99" fill="#071B70" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">
                              SEO &amp; Local Maps
                            </text>
                            <rect x="32" y="112" width="60" height="6" rx="3" fill="#CBD5E1" />
                            <rect x="98" y="112" width="76" height="6" rx="3" fill="#00BCEB" />
                            <rect x="180" y="112" width="78" height="6" rx="3" fill="#087CCB" />
                          </g>

                          {/* 2. Next.js Websites */}
                          <g onClick={() => setCopilotNode('web')} onMouseEnter={() => setCopilotNode('web')} className="cursor-pointer">
                            <rect
                              x="286"
                              y="50"
                              width="256"
                              height="88"
                              rx="12"
                              fill={copilotNode === 'web' ? '#ECFDF5' : '#F8FAFC'}
                              stroke={copilotNode === 'web' ? '#16A34A' : '#E2E8F0'}
                              strokeWidth={copilotNode === 'web' ? '1.8' : '1.1'}
                            />
                            <circle cx="330" cy="94" r="25" stroke="#E2E8F0" strokeWidth="5" />
                            <circle cx="330" cy="94" r="25" stroke="#16A34A" strokeWidth="5" strokeDasharray="142 157" strokeLinecap="round" />
                            <text x="330" y="98.5" textAnchor="middle" fill="#071B70" fontSize="12" fontWeight="800" fontFamily="system-ui, sans-serif">
                              99+
                            </text>
                            <text x="370" y="80" fill="#15803D" fontSize="8.5" fontWeight="800" fontFamily="monospace">
                              NEXT.JS 15
                            </text>
                            <text x="370" y="98" fill="#071B70" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">
                              Web Builds
                            </text>
                            <text x="370" y="114" fill="#64748B" fontSize="9.2" fontWeight="600" fontFamily="monospace">
                              &lt;0.9s Load SLA
                            </text>
                          </g>

                          {/* 3. Google & Meta Ads */}
                          <g onClick={() => setCopilotNode('ads')} onMouseEnter={() => setCopilotNode('ads')} className="cursor-pointer">
                            <rect
                              x="18"
                              y="150"
                              width="318"
                              height="88"
                              rx="12"
                              fill={copilotNode === 'ads' ? '#EDF5FD' : '#F8FAFC'}
                              stroke={copilotNode === 'ads' ? '#087CCB' : '#E2E8F0'}
                              strokeWidth={copilotNode === 'ads' ? '1.8' : '1.1'}
                            />
                            <text x="32" y="172" fill="#071B70" fontSize="12.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                              Google &amp; Meta Ads
                            </text>
                            <rect x="248" y="160" width="74" height="19" rx="9.5" fill="#071B70" />
                            <text x="285" y="173" textAnchor="middle" fill="#FFC400" fontSize="8.4" fontWeight="800" fontFamily="monospace">
                              6.8X ROAS
                            </text>
                            <path d="M32 224 L32 216 C92 212, 160 198, 224 192 C264 188, 294 184, 320 181 L320 224 Z" fill="url(#cpMiniRoas)" />
                            <path d="M32 216 C92 212, 160 198, 224 192 C264 188, 294 184, 320 181" stroke="#087CCB" strokeWidth="2.4" strokeLinecap="round" />
                            <circle r="3.8" fill="#00BCEB" stroke="#071B70" strokeWidth="1.2">
                              <animateMotion dur="2.6s" repeatCount="indefinite" path="M32 216 C92 212, 160 198, 224 192 C264 188, 294 184, 320 181" />
                            </circle>
                          </g>

                          {/* 4. Social & D2C Scale */}
                          <g onClick={() => setCopilotNode('social')} onMouseEnter={() => setCopilotNode('social')} className="cursor-pointer">
                            <rect
                              x="348"
                              y="150"
                              width="194"
                              height="88"
                              rx="12"
                              fill={copilotNode === 'social' ? '#0A248F' : '#071B70'}
                              stroke={copilotNode === 'social' ? '#00BCEB' : '#071B70'}
                              strokeWidth="1.5"
                            />
                            <text x="364" y="171" fill="#FFC400" fontSize="8.2" fontWeight="800" fontFamily="monospace">
                              D2C &amp; REELS
                            </text>
                            <text x="364" y="191" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
                              50+ Brands
                            </text>
                            <rect x="364" y="205" width="7" height="14" rx="2" fill="#087CCB" className="animate-bar-pulse" />
                            <rect x="376" y="199" width="7" height="20" rx="2" fill="#00BCEB" className="animate-bar-pulse" style={{ animationDelay: '0.25s' }} />
                            <rect x="388" y="203" width="7" height="16" rx="2" fill="#087CCB" className="animate-bar-pulse" style={{ animationDelay: '0.5s' }} />
                            <rect x="400" y="196" width="7" height="23" rx="2" fill="#FFC400" className="animate-bar-pulse" style={{ animationDelay: '0.75s' }} />
                            <text x="418" y="216" fill="#00BCEB" fontSize="8.8" fontWeight="800" fontFamily="monospace">
                              PAN-INDIA
                            </text>
                          </g>
                        </g>
                      </svg>
                </div>

                {/* Right 40% — Open Editorial Narrative & Underline Tabs */}
                <div className="lg:col-span-4 order-1 lg:order-2 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display font-black text-4xl sm:text-[2.75rem] text-[#087CCB]/24 tabular-nums leading-none">
                        02
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tag text-[10.5px] font-bold uppercase tracking-widest text-[#087CCB]">
                        <span className="w-4 h-[1.5px] bg-[#087CCB]/60" />
                        Indian Market
                      </span>
                    </div>
                    <span className="font-mono-tag text-[10.5px] font-bold text-slate-500">
                      10 Practices
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2rem] text-[#071B70] tracking-tight leading-[1.12]">
                      {BUSINESS_VERTICALS[1].name}
                    </h3>
                    <p className="text-sm font-semibold text-[#071B70]/90 leading-snug">
                      {BUSINESS_VERTICALS[1].storyHook}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {BUSINESS_VERTICALS[1].summary}
                    </p>
                  </div>

                  {/* Borderless Underline Capability Tabs */}
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 text-xs">
                      {COPILOT_NODES.map((node) => {
                        const isSelected = copilotNode === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setCopilotNode(node.id)}
                            onMouseEnter={() => setCopilotNode(node.id)}
                            className={`relative inline-flex items-center gap-1.5 pb-2.5 transition-colors cursor-pointer ${
                              isSelected
                                ? 'text-[#071B70] font-bold'
                                : 'text-slate-500 hover:text-[#071B70] font-medium'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-transform ${
                                isSelected ? 'bg-[#087CCB] scale-125' : 'bg-slate-300'
                              }`}
                            />
                            <span>{node.label}</span>
                            {isSelected && (
                              <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[#087CCB] rounded-full" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <p className="border-l-2 border-[#087CCB] bg-linear-to-r from-[#087CCB]/[0.06] to-transparent py-2 pl-3.5 pr-2 rounded-r-lg text-xs sm:text-[13px] text-[#071B70] font-medium leading-relaxed min-h-[2.85rem] flex items-center">
                      {activeCopilotDetail.detail}
                    </p>
                  </div>

                  {/* Proof Metrics Strip (Hairline Divided) + CTA */}
                  <div className="pt-2 space-y-5">
                    <div className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200/80 py-3">
                      <div className="pr-3">
                        <div className="font-display font-extrabold text-lg sm:text-xl text-[#071B70] tabular-nums leading-none">
                          6.8X
                        </div>
                        <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-500 mt-1">
                          Avg ROAS
                        </div>
                      </div>
                      <div className="px-3">
                        <div className="font-display font-extrabold text-lg sm:text-xl text-[#087CCB] tabular-nums leading-none">
                          &lt;0.9s
                        </div>
                        <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-500 mt-1">
                          Web SLA
                        </div>
                      </div>
                      <div className="pl-3">
                        <div className="font-display font-extrabold text-lg sm:text-xl text-[#071B70] tabular-nums leading-none">
                          50+
                        </div>
                        <div className="font-mono-tag text-[9.5px] uppercase tracking-wider text-slate-500 mt-1">
                          Brands
                        </div>
                      </div>
                    </div>

                    <a
                      href={BUSINESS_VERTICALS[1].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary group w-full sm:w-auto !min-h-[2.85rem] !px-6 !py-2.5 !text-xs sm:!text-sm"
                    >
                      <span>Visit {BUSINESS_VERTICALS[1].domain}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                  How we work
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[2.65rem] text-[#071B70] tracking-tight leading-[1.1]">
                  Marketing That Answers{' '}
                  <span className="text-[#087CCB]">to Your Revenue.</span>
                </h2>
              </div>

              <p className="text-slate-600 text-sm sm:text-lg leading-relaxed">
                Most agencies split the work between teams that rarely talk. The creative team makes ads without knowing your margins. The ads team spends budget without knowing your brand. At <strong className="text-[#071B70] font-semibold">NovaSpark</strong>, one team owns strategy, creative, tech, and ads, and everyone works toward the same revenue target.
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
                    We handle the whole path, from the search that finds you to the page that sells and the follow-up that brings customers back.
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
                    We report revenue, verified cost per customer, and conversions from your own tracking, so the numbers hold up when you check them.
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
                Full-stack capabilities
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Six Services. One Team Running Them.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-xl">
                Each service feeds the others, so traffic, leads, and sales keep building month after month.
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
                The NovaSpark difference
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Why Growing Brands Choose NovaSpark.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Pick a principle to see how a typical agency handles it and how we do it.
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
                Selected case studies
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Real Brands. Measured Results.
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
                <span>Read the Case Study</span>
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
                    <span>Read the Case Study</span>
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
                Industry playbooks
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#071B70] tracking-tight">
                Industries We Know Well.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Every industry buys differently, so each one gets a growth plan built around how its customers decide.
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
                Meet the People Behind Your Growth.
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Senior operators lead every account, from the first audit to the weekly results call.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
            <article className="lg:col-span-7 card-tactile p-4 sm:p-6 group flex flex-col justify-between gap-4">
              <div className="space-y-3.5 flex-1 flex flex-col">
                <Link
                  href="/contact"
                  className="relative aspect-16/9 sm:aspect-16/10 lg:aspect-auto lg:flex-1 lg:min-h-[260px] w-full rounded-xl overflow-hidden bg-slate-100 block"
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
                  <span className="px-2.5 py-0.5 rounded-full bg-[#071B70] text-[#FFC400] font-bold uppercase text-[10px]">
                    Featured Playbook
                  </span>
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-semibold text-[#071B70]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#087CCB] shrink-0" />
                    <span>Meta CAPI Pipeline</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#087CCB] shrink-0" />
                    <span>Enhanced Conversions</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#087CCB] shrink-0" />
                    <span>+30% Match Quality</span>
                  </div>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#071B70] hover:text-[#087CCB] pt-3 border-t border-slate-100"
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
                  Let&apos;s build a marketing plan that grows your revenue and brings down what you pay for each new customer.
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
