import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0F172A] via-[#0B0F19] to-[#030712] text-white pt-16 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00BCEB]/40 to-transparent" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#087CCB]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00BCEB]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block bg-white/95 rounded-xl px-3.5 py-2 shadow-lg ring-1 ring-white/20 hover:scale-[1.02] transition-transform"
            >
              <div className="relative h-10 w-40">
                <Image
                  src="/images/logo.png"
                  alt="NovaSpark Digital Marketing Agency"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Your Business, Our Strategy. We unify creative direction, algorithmic media, and full-funnel engineering to help 100+ businesses build enduring brands and measurable revenue growth.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs text-slate-300 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Trusted by 100+ Businesses Across India</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-400 pt-1">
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

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#00BCEB]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Services', href: '/services' },
                { label: 'Case Studies & Results', href: '/case-studies' },
                { label: 'Contact Us', href: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#00BCEB]">
              Our Core Services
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
                    className="text-slate-300 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{srv.name}</span>
                    <span className="text-[10px] text-slate-500 group-hover:text-[#FFC400] transition-colors">
                      {srv.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dark Glass Contact Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white/[0.05] backdrop-blur-md border border-white/10 p-5 space-y-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <h4 className="font-mono-tag text-[11px] font-bold uppercase tracking-widest text-[#00BCEB]">
                  Contact Us
                </h4>
                <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/20 px-2 py-0.5 rounded-full">
                  IST 9:30–7:00
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFC400] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    Bhubaneswar, 751015, Odisha, India
                  </span>
                </div>
                <a href="tel:+918280788689" className="flex items-center gap-2.5 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-[#00BCEB] shrink-0" />
                  <span>+91 8280788689</span>
                </a>
                <a href="mailto:novasparkdmagency@gmail.com" className="flex items-center gap-2.5 hover:text-white transition-colors truncate">
                  <Mail className="w-4 h-4 text-[#00BCEB] shrink-0" />
                  <span className="truncate">novasparkdmagency@gmail.com</span>
                </a>
              </div>

              <Link
                href="/contact"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#087CCB] to-[#00BCEB] hover:from-[#FFC400] hover:to-[#FF7900] hover:text-[#071B70] text-white text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all duration-200"
              >
                <span>Get a Free Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} NovaSpark Digital Marketing Agency | All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/admin"
              className="flex items-center gap-1.5 text-slate-500 hover:text-[#00BCEB] transition-colors"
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
