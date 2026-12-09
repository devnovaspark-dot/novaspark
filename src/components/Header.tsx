'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Phone,
  Search,
  Zap,
  BarChart3,
  Globe,
  Share2,
  FileText,
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// SIX FINALIZED CORE SERVICES FOR NOVASPARK
// 1. Performance Marketing (Google Ads, Meta Ads, LinkedIn Ads)
// 2. SEO, AEO & GEO (SEO, Answer Engine Optimization, Generative Engine)
// 3. Social Media Marketing
// 4. Content Marketing
// 5. Web Design & Development
// 6. Amazon Marketing & PPC
// ═══════════════════════════════════════════════════════════════
export const SIX_CORE_SERVICES = [
  {
    id: 'performance-marketing',
    name: 'Performance Marketing',
    shortName: 'Performance Marketing',
    subItems: ['Google Ads', 'Meta Ads', 'LinkedIn Ads'],
    badge: 'Google • Meta • LinkedIn Ads',
    desc: 'Multi-channel paid acquisition engineered with first-party CAPI attribution.',
    metric: '4.8X Max ROAS',
    image: '/images/dashboard_hero.jpg',
    icon: Zap,
    href: '/services/performance-marketing',
  },
  {
    id: 'seo-aeo-geo',
    name: 'SEO, AEO & GEO',
    shortName: 'SEO, AEO & GEO',
    subItems: ['Search Engine Optimization', 'Answer Engine Optimization', 'Generative Engine Optimization'],
    badge: 'Search • Perplexity • ChatGPT',
    desc: 'Dominate traditional Google SERPs, AI Overviews, and generative answer engines.',
    metric: '+180% Organic',
    image: '/images/team_office.jpg',
    icon: Search,
    href: '/services/seo-aeo-geo',
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    shortName: 'Social Media Marketing',
    subItems: ['Short-Form Video', 'Community Growth', 'Creator & UGC'],
    badge: 'Reels • Shorts • Community',
    desc: 'High-tempo vertical video production, editorial grids, and active buyer community nurture.',
    metric: '+410% Reach',
    image: '/images/work_fashion.jpg',
    icon: Share2,
    href: '/services/social-media-marketing',
  },
  {
    id: 'content-marketing',
    name: 'Content Marketing',
    shortName: 'Content Marketing',
    subItems: ['Thought Leadership', 'Buyer Enablement', 'Semantic Whitepapers'],
    badge: 'High-Intent ICP Content',
    desc: 'Authoritative bottom-of-funnel content and buyer enablement assets that shorten sales cycles.',
    metric: '3.2X Pipeline',
    image: '/images/hero_studio.jpg',
    icon: FileText,
    href: '/services/content-marketing',
  },
  {
    id: 'web-design-development',
    name: 'Web Design & Development',
    shortName: 'Web Design & Development',
    subItems: ['Next.js & React Apps', 'UI/UX & Brand Systems', 'CRO Landing Pages'],
    badge: 'Next.js • UI/UX • CRO',
    desc: 'Sub-second custom Next.js websites, UI/UX systems, and high-converting pages.',
    metric: '99+ Core Vitals',
    image: '/images/work_realestate.jpg',
    icon: Globe,
    href: '/services/web-design-development',
  },
  {
    id: 'amazon-marketing-ppc',
    name: 'Amazon Marketing & PPC',
    shortName: 'Amazon Marketing & PPC',
    subItems: ['Sponsored Ads & DSP', 'Buy Box Defense', 'A+ Storefront CRO'],
    badge: 'Sponsored Ads & DSP',
    desc: 'Marketplace dominance, aggressive ACoS compression, ASIN conquesting, and Buy Box scaling.',
    metric: '-32% ACoS',
    image: '/images/work_restaurant.jpg',
    icon: BarChart3,
    href: '/services/amazon-marketing-ppc',
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [servicesDropdownPinned, setServicesDropdownPinned] = useState(false);
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesContainerRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const activeRouteService = SIX_CORE_SERVICES.find((s) => pathname === s.href);
  const previewService =
    SIX_CORE_SERVICES.find((s) => s.id === hoveredServiceId) ||
    activeRouteService ||
    SIX_CORE_SERVICES[0];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setServicesDropdownPinned(false);
    setHoveredServiceId(null);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesDropdownOpen(false);
        setServicesDropdownPinned(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesContainerRef.current && !servicesContainerRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
        setServicesDropdownPinned(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeServicesDropdown = () => {
    setServicesDropdownOpen(false);
    setServicesDropdownPinned(false);
  };

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (servicesDropdownPinned) return;
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 300);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3'
            : 'bg-white/80 backdrop-blur-xs py-4 lg:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center group focus:outline-none">
              <div className="relative h-10 sm:h-11 w-36 sm:w-40 transition-transform duration-200 group-hover:scale-[1.02]">
                <Image
                  src="/images/logo.png"
                  alt="NovaSpark Digital Marketing Agency"
                  fill
                  priority
                  className="object-contain object-left"
                  sizes="160px"
                />
              </div>
            </Link>

            {/* Desktop Navigation Bar */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 backdrop-blur-md p-1.5 rounded-full border border-slate-200/80 shadow-2xs">
              <Link
                href="/"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  pathname === '/'
                    ? 'bg-white text-[#071B70] font-bold shadow-xs border border-slate-200/60'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/60'
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  pathname.startsWith('/about')
                    ? 'bg-white text-[#071B70] font-bold shadow-xs border border-slate-200/60'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/60'
                }`}
              >
                About Us
              </Link>

              {/* Services Link with Persistent Click-to-Pin & Hover Mega-Dropdown */}
              <div
                ref={servicesContainerRef}
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={servicesDropdownOpen}
                  onClick={() => {
                    if (servicesDropdownPinned) {
                      closeServicesDropdown();
                    } else {
                      setServicesDropdownPinned(true);
                      setServicesDropdownOpen(true);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                    pathname.startsWith('/services') || servicesDropdownOpen
                      ? `bg-white text-[#071B70] font-bold shadow-xs border border-slate-200/70 ${
                          servicesDropdownPinned ? 'ring-2 ring-[#087CCB]/25' : ''
                        }`
                      : 'text-slate-600 hover:text-[#071B70] hover:bg-white/60'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesDropdownOpen ? 'rotate-180 text-[#087CCB]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {/* Modern Asymmetric Split Mega-Dropdown */}
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[min(92vw,680px)] lg:w-[740px] z-50 transition-all duration-200 origin-top ${
                    servicesDropdownOpen
                      ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                      : 'opacity-0 -translate-y-1.5 scale-[0.98] pointer-events-none'
                  }`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="bg-white/98 backdrop-blur-xl rounded-3xl shadow-[0_30px_70px_-14px_rgba(7,27,112,0.22),0_0_0_1px_rgba(226,232,240,0.95)] overflow-hidden grid grid-cols-12 items-stretch">
                    {/* Left 7 Cols: Clean Scannable Service List */}
                    <div className="col-span-7 p-4 flex flex-col justify-between bg-white">
                      <div>
                        <div className="px-2 pb-2.5 mb-2 flex items-center justify-between border-b border-slate-100">
                          <span className="inline-flex items-center gap-1.5 font-mono-tag text-[10px] font-bold tracking-[0.14em] uppercase text-[#087CCB]">
                            <span className="w-4 h-[2px] bg-[#087CCB]" />
                            Growth Capabilities
                          </span>
                          <Link
                            href="/services"
                            onClick={closeServicesDropdown}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#071B70] hover:text-[#087CCB] transition-colors"
                          >
                            <span>View All Services</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        <div className="space-y-1">
                          {SIX_CORE_SERVICES.map((service) => {
                            const IconComp = service.icon;
                            const isRouteActive = pathname === service.href;
                            const isPreviewed = previewService.id === service.id;
                            return (
                              <Link
                                key={service.id}
                                href={service.href}
                                onMouseEnter={() => setHoveredServiceId(service.id)}
                                onFocus={() => setHoveredServiceId(service.id)}
                                onClick={closeServicesDropdown}
                                className={`group flex items-center gap-3 px-2.5 py-2.5 rounded-2xl transition-all duration-150 border ${
                                  isPreviewed || isRouteActive
                                    ? 'bg-[#F0F7FF]/90 border-[#087CCB]/25'
                                    : 'border-transparent hover:bg-[#F8FAFC]'
                                }`}
                              >
                                <div
                                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-150 ${
                                    isPreviewed || isRouteActive
                                      ? 'bg-[#071B70] text-[#FFC400]'
                                      : 'bg-[#F0F7FF] text-[#087CCB]'
                                  }`}
                                >
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div
                                    className={`font-display font-bold text-[13px] transition-colors leading-snug truncate ${
                                      isPreviewed || isRouteActive ? 'text-[#071B70]' : 'text-slate-800'
                                    }`}
                                  >
                                    {service.name}
                                  </div>
                                  <p className="text-[11px] text-slate-500 mt-0.5 leading-tight truncate">
                                    {service.badge}
                                  </p>
                                </div>
                                <ArrowRight
                                  className={`w-3.5 h-3.5 text-[#087CCB] transition-all shrink-0 ${
                                    isPreviewed || isRouteActive
                                      ? 'opacity-100 translate-x-0'
                                      : 'opacity-0 -translate-x-1'
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right 5 Cols: Edge-to-Edge Top Topic Image + Full Title Preview Card */}
                    <div className="col-span-5 bg-linear-to-br from-[#071B70] via-[#06165A] to-[#040D36] text-white flex flex-col justify-between relative overflow-hidden border-l border-white/10">
                      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />

                      {/* Seamless Full-Bleed Top Topic Preview */}
                      <Link
                        href={previewService.href}
                        onClick={closeServicesDropdown}
                        className="relative z-10 block w-full h-[205px] overflow-hidden border-b border-white/12 bg-[#040D36] group shrink-0"
                      >
                        <Image
                          src={previewService.image}
                          alt={previewService.name}
                          fill
                          sizes="320px"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </Link>

                      <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <span className="inline-block font-mono-tag text-[9.5px] font-bold text-[#071B70] bg-[#FFC400] px-2.5 py-0.5 rounded-full tabular-nums">
                            {previewService.metric}
                          </span>
                          <h4 className="font-display font-extrabold text-[15px] text-white leading-snug">
                            {previewService.name}
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {previewService.desc}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                          <Link
                            href={previewService.href}
                            onClick={closeServicesDropdown}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FFC400] hover:bg-[#FF7900] text-[#071B70] hover:text-white text-xs font-bold shadow-sm transition-colors"
                          >
                            <span>Explore Service</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href="/contact"
                            onClick={closeServicesDropdown}
                            className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-semibold text-white transition-colors shrink-0"
                          >
                            Free Audit
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/case-studies"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  pathname.startsWith('/case-studies')
                    ? 'bg-white text-[#071B70] font-bold shadow-xs border border-slate-200/60'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/60'
                }`}
              >
                Case Studies
              </Link>

              <Link
                href="/contact"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  pathname.startsWith('/contact')
                    ? 'bg-white text-[#071B70] font-bold shadow-xs border border-slate-200/60'
                    : 'text-slate-600 hover:text-[#071B70] hover:bg-white/60'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:+918280788689"
                className="hidden xl:flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#071B70] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#087CCB]" />
                <span>+91 8280788689</span>
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#071B70] hover:bg-[#087CCB] text-white text-xs font-semibold tracking-wide shadow-xs transition-all duration-200"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:text-[#071B70] hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-slate-900/55 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="fixed top-0 right-0 h-dvh w-[84%] max-w-[310px] bg-white shadow-2xl flex flex-col overflow-hidden border-l border-slate-200/80">
            {/* ── Drawer Header ── */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 shrink-0">
              <div className="relative h-8 w-32">
                <Image
                  src="/images/logo.png"
                  alt="NovaSpark Digital Marketing Agency"
                  fill
                  sizes="128px"
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-500 hover:text-[#071B70] hover:bg-slate-100 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ── Scrollable Nav Body ── */}
            <div className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-1">
              <div className="px-2 pb-1.5 font-mono-tag text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Navigation
              </div>

              {/* Home & About */}
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
              ].map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                      isActive
                        ? 'bg-[#F0F7FF] text-[#071B70] font-bold border border-[#087CCB]/20'
                        : 'text-slate-700 font-medium hover:bg-slate-50 hover:text-[#071B70]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#087CCB]" />}
                  </Link>
                );
              })}

              {/* ── Services Accordion ── */}
              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMobileServicesOpen((prev) => !prev);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    mobileServicesOpen || pathname.startsWith('/services')
                      ? 'bg-[#F0F7FF] text-[#071B70] font-bold border border-[#087CCB]/20'
                      : 'text-slate-700 font-medium hover:bg-slate-50 hover:text-[#071B70]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180 text-[#087CCB]' : 'text-slate-400'
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-250 ease-out ${
                    mobileServicesOpen ? 'grid-rows-[1fr] opacity-100 mt-1.5' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="rounded-xl overflow-hidden border border-slate-200/80 bg-[#F7F9FC]">
                      <div className="p-1.5 space-y-0.5">
                        {SIX_CORE_SERVICES.map((s) => {
                          const IconComp = s.icon;
                          const isActive = pathname === s.href;
                          return (
                            <Link
                              key={s.id}
                              href={s.href}
                              className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors ${
                                isActive
                                  ? 'bg-[#071B70] text-white'
                                  : 'hover:bg-white active:bg-slate-100'
                              }`}
                            >
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                  isActive ? 'bg-white/15' : 'bg-white border border-slate-200/80'
                                }`}
                              >
                                <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#FFC400]' : 'text-[#087CCB]'}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className={`text-xs font-semibold leading-tight truncate ${isActive ? 'text-white' : 'text-slate-800'}`}>
                                  {s.name}
                                </div>
                                <div className={`text-[10px] mt-0.5 truncate ${isActive ? 'text-white/70' : 'text-slate-500'}`}>
                                  {s.badge}
                                </div>
                              </div>
                              <span
                                className={`font-mono-tag text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 tabular-nums ${
                                  isActive
                                    ? 'bg-[#FFC400] text-[#071B70]'
                                    : 'bg-white text-[#087CCB] border border-slate-200/80'
                                }`}
                              >
                                {s.metric}
                              </span>
                            </Link>
                          );
                        })}
                      </div>

                      <Link
                        href="/services"
                        className="flex items-center justify-between px-3 py-2 border-t border-slate-200/80 bg-white text-xs font-bold text-[#087CCB] hover:text-[#071B70] transition-colors"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Studies & Contact */}
              {[
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                      isActive
                        ? 'bg-[#F0F7FF] text-[#071B70] font-bold border border-[#087CCB]/20'
                        : 'text-slate-700 font-medium hover:bg-slate-50 hover:text-[#071B70]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#087CCB]" />}
                  </Link>
                );
              })}
            </div>

            {/* ── Drawer Footer ── */}
            <div className="px-3.5 py-3.5 border-t border-slate-100 space-y-2 shrink-0 bg-white">
              <a
                href="tel:+918280788689"
                className="flex items-center justify-center gap-2 w-full h-10 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-[#071B70] hover:border-[#087CCB] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#087CCB]" />
                <span>+91 82807 88689</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full h-10 rounded-xl bg-gradient-to-r from-[#071B70] to-[#087CCB] text-white text-xs font-bold shadow-md hover:opacity-95 transition-opacity"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
