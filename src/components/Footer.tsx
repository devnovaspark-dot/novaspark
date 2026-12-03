import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#061248] via-[#040B2E] to-[#020617] text-white pt-10 pb-6 sm:pt-14 sm:pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Subtle Centered Top Hairline Accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00BCEB]/45 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 4-Column Directory (Uniform Top Alignment) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10 pb-8 sm:pb-12 border-b border-white/10 items-start">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.4)] ring-1 ring-white/20 hover:scale-[1.02] transition-transform"
            >
              <div className="relative h-9 w-36">
                <Image
                  src="/images/logo.png"
                  alt="NovaSpark Digital Marketing Agency"
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>
            </Link>

            <div className="space-y-2">
              <div className="font-mono-tag text-[10px] font-semibold uppercase tracking-[0.16em] text-[#00BCEB]">
                Your Business, Our Strategy
              </div>
              <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
                We unify creative direction, algorithmic paid acquisition, SEO/AEO, and Next.js engineering into one accountable growth system.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Trusted by 100+ Businesses Across India</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-300 pt-0.5">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center hover:bg-[#FFC400] hover:text-[#071B70] hover:border-[#FFC400] hover:-translate-y-0.5 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.59 1.59 0 1 0-.05-3.18 1.59 1.59 0 0 0 .05 3.18m1.4 9.74v-8.37H5.06v8.37h2.8z"/>
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center hover:bg-[#FFC400] hover:text-[#071B70] hover:border-[#FFC400] hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Twitter / X"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center hover:bg-[#FFC400] hover:text-[#071B70] hover:border-[#FFC400] hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center hover:bg-[#FFC400] hover:text-[#071B70] hover:border-[#FFC400] hover:-translate-y-0.5 transition-all duration-200"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#00BCEB]">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Services', href: '/services' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Contact Us', href: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-[#FFC400] transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#00BCEB]">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Performance Marketing', tag: 'Google • Meta', href: '/services/performance-marketing' },
                { name: 'SEO, AEO & GEO', tag: 'Search + AI', href: '/services/seo-aeo-geo' },
                { name: 'Social Media Marketing', tag: 'Short-Form', href: '/services/social-media-marketing' },
                { name: 'Content Marketing', tag: 'Pipeline', href: '/services/content-marketing' },
                { name: 'Web Design & Development', tag: 'Next.js • CRO', href: '/services/web-design-development' },
                { name: 'Amazon Marketing & PPC', tag: 'Marketplace', href: '/services/amazon-marketing-ppc' },
              ].map((srv) => (
                <li key={srv.href}>
                  <Link
                    href={srv.href}
                    className="text-slate-300 hover:text-white transition-colors flex items-center justify-between gap-2 group"
                  >
                    <span className="group-hover:text-[#FFC400] transition-colors">{srv.name}</span>
                    <span className="font-mono-tag text-[10px] text-slate-400 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-md group-hover:text-[#00BCEB] group-hover:border-[#00BCEB]/30 transition-colors shrink-0">
                      {srv.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Studio Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-5 space-y-4 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#00BCEB]">
                  Direct Studio Line
                </h4>
                <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 rounded-full">
                  9:30–7:00 IST
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-200">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFC400] shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-slate-300">
                    Bhubaneswar, 751015, Odisha, India
                  </span>
                </div>
                <a href="tel:+918280788689" className="flex items-center gap-2.5 hover:text-[#FFC400] transition-colors">
                  <Phone className="w-4 h-4 text-[#00BCEB] shrink-0" />
                  <span className="font-medium">+91 82807 88689</span>
                </a>
                <a href="mailto:novasparkdmagency@gmail.com" className="flex items-center gap-2.5 hover:text-[#FFC400] transition-colors min-w-0">
                  <Mail className="w-4 h-4 text-[#00BCEB] shrink-0" />
                  <span className="truncate">novasparkdmagency@gmail.com</span>
                </a>
              </div>

              <Link
                href="/contact"
                className="w-full h-10 px-4 rounded-xl bg-[#FFC400] hover:bg-[#FFD338] text-[#071B70] text-xs font-bold tracking-wide flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <span>Get a Free Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Our Ventures Strip */}
        <div className="py-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span className="font-mono-tag text-[10px] font-bold uppercase tracking-widest text-[#00BCEB]">
            Our Business Verticals
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="https://marketingcopilot.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#FFC400] transition-colors group"
            >
              <span className="font-semibold">Marketing Copilot</span>
              <span className="font-mono-tag text-[10px] text-slate-400">• India Market</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#00BCEB] group-hover:text-[#FFC400]" />
            </a>
            <a
              href="https://www.hiredesimarketer.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#FFC400] transition-colors group"
            >
              <span className="font-semibold">Hire Desi Marketer (HDM)</span>
              <span className="font-mono-tag text-[10px] text-slate-400">• USA, Australia &amp; Canada</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7900] group-hover:text-[#FFC400]" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & System Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} NovaSpark Digital Marketing Agency. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#00BCEB] transition-colors"
              title="Admin Lead CRM Portal"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
