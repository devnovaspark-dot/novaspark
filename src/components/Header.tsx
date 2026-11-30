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
  Sparkles,
  MapPin,
  TrendingUp,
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
    desc: 'Algorithmic multi-channel advertising with first-party CAPI attribution.',
    metric: '4.8X Max ROAS',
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
    icon: FileText,
    href: '/services/content-marketing',
  },
  {
    id: 'web-design-development',
    name: 'Web Design & Development',
    shortName: 'Web Design & Development',
    subItems: ['Next.js & React Apps', 'UI/UX & Brand Systems', 'CRO Landing Pages'],
    badge: 'Next.js • UI/UX • CRO',
    desc: 'High-speed custom websites, bespoke UI/UX systems, and conversion-engineered landing pages.',
    metric: '99+ Core Vitals',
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
    icon: BarChart3,
    href: '/services/amazon-marketing-ppc',
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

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
  }, [pathname]);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 180);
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
              <div className="relative h-10 sm:h-12 w-36 sm:w-44 animate-logo-float transition-transform duration-300 group-hover:scale-[1.03]">
                <Image
                  src="/images/logo.png"
                  alt="NovaSpark Digital Marketing Agency"
                  fill
                  priority
                  className="object-contain object-left"
                  sizes="176px"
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

              {/* Services Link with Animated Mega-Dropdown */}
              <div
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/services"
                  className={`px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-1.5 transition-all duration-200 ${
                    pathname.startsWith('/services')
                      ? 'bg-white text-[#071B70] font-bold shadow-xs border border-slate-200/60'
                      : 'text-slate-600 hover:text-[#071B70] hover:bg-white/60'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesDropdownOpen ? 'rotate-180 text-[#087CCB]' : 'text-slate-400'
                    }`}
                  />
                </Link>

                {/* Sleek Compact Services Dropdown */}
                {servicesDropdownOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[580px] z-50 animate-in fade-in zoom-in-95 duration-150"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white rounded-2xl shadow-[0_24px_48px_-12px_rgba(7,27,112,0.16),0_0_0_1px_rgba(226,232,240,0.95)] overflow-hidden">
                      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between border-b border-slate-100">
                        <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400">
                          Growth Capabilities
                        </span>
                        <Link
                          href="/services"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#087CCB] hover:text-[#071B70] transition-colors"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="p-2.5 grid grid-cols-2 gap-1">
                        {SIX_CORE_SERVICES.map((service) => {
                          const IconComp = service.icon;
                          const isActive = pathname === service.href;
                          return (
                            <Link
                              key={service.id}
                              href={service.href}
                              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 ${
                                isActive
                                  ? 'bg-[#F0F7FF] ring-1 ring-[#BAE6FD]/80'
                                  : 'hover:bg-[#F7F9FC]'
                              }`}
                            >
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-150 ${
                                  isActive
                                    ? 'bg-[#071B70] text-white'
                                    : 'bg-[#F0F7FF] text-[#087CCB] group-hover:bg-[#071B70] group-hover:text-white'
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="font-display font-semibold text-[13px] text-[#071B70] group-hover:text-[#087CCB] transition-colors leading-snug whitespace-nowrap">
                                  {service.name}
                                </div>
                                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight whitespace-nowrap">
                                  {service.badge}
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#087CCB] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                            </Link>
                          );
                        })}
                      </div>

                      <div className="bg-[#F7F9FC] border-t border-slate-200/70 px-4 py-2.5 flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                          Not sure which growth lever to prioritize?
                        </span>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071B70] hover:text-[#087CCB] transition-colors"
                        >
                          <span>Book Free Strategy Audit</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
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
          className="fixed inset-0 z-50 md:hidden bg-slate-900/60 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="fixed inset-y-0 right-0 w-[88%] max-w-xs bg-white shadow-2xl flex flex-col overflow-hidden">

            {/* ── Drawer Header ── */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
              <div className="relative h-9 w-32">
                <Image
                  src="/images/logo.png"
                  alt="NovaSpark Digital Marketing Agency"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ── Scrollable Nav Body ── */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">

              {/* Nav links */}
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    pathname === item.href
                      ? 'bg-[#071B70] text-white'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#071B70]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* ── Services Accordion ── */}
              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMobileServicesOpen((prev) => !prev);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    mobileServicesOpen
                      ? 'bg-[#F0F7FF] text-[#071B70]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#071B70]'
                  }`}
                >
                  <span>Services</span>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    mobileServicesOpen ? 'bg-[#071B70] text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {mobileServicesOpen && (
                  <div className="mt-1.5 rounded-2xl overflow-hidden border border-slate-100 bg-[#F7F9FC]">
                    {/* Services header bar */}
                    <div className="px-3 py-2 bg-gradient-to-r from-[#071B70] to-[#087CCB] flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                        Our Services
                      </span>
                      <span className="text-[10px] font-bold text-[#FFC400]">6 Capabilities</span>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      {SIX_CORE_SERVICES.map((s) => {
                        const IconComp = s.icon;
                        const isActive = pathname === s.href;
                        return (
                          <Link
                            key={s.id}
                            href={s.href}
                            className={`flex items-center gap-3 px-2.5 py-2 rounded-xl transition-all ${
                              isActive
                                ? 'bg-[#071B70] text-white'
                                : 'hover:bg-white active:bg-slate-100'
                            }`}
                          >
                            {/* Icon */}
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isActive ? 'bg-white/20' : 'bg-white border border-slate-200'
                            }`}>
                              <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#FFC400]' : 'text-[#087CCB]'}`} />
                            </div>
                            {/* Text */}
                            <div className="flex-1 min-w-0">
                              <div className={`text-xs font-bold leading-tight ${isActive ? 'text-white' : 'text-slate-800'}`}>
                                {s.name}
                              </div>
                              <div className={`text-[10px] mt-0.5 ${isActive ? 'text-white/70' : 'text-slate-500'}`}>
                                {s.badge}
                              </div>
                            </div>
                            {/* Metric */}
                            <span className={`text-[9px] font-bold shrink-0 px-1.5 py-0.5 rounded-full ${
                              isActive
                                ? 'bg-[#FFC400] text-[#071B70]'
                                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            }`}>
                              {s.metric}
                            </span>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Footer link */}
                    <Link
                      href="/services"
                      className="flex items-center justify-between px-4 py-2.5 border-t border-slate-200 bg-white text-xs font-bold text-[#087CCB] hover:text-[#071B70] transition-colors"
                    >
                      <span>View All Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Remaining nav links */}
              {[
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    pathname.startsWith(item.href)
                      ? 'bg-[#071B70] text-white'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#071B70]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* ── Drawer Footer ── */}
            <div className="px-4 py-4 border-t border-slate-100 space-y-2.5 shrink-0 bg-white">
              <a
                href="tel:+918280788689"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 hover:border-[#087CCB] hover:text-[#087CCB] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#087CCB]" />
                <span>+91 82807 88689</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#071B70] to-[#087CCB] text-white text-xs font-bold shadow-lg hover:opacity-90 transition-opacity"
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
