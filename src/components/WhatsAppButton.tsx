'use client';

export default function WhatsAppButton() {
  const phone = '918280788689';
  const defaultText = encodeURIComponent(
    'Hi NovaSpark, I would like to explore a digital growth and marketing consultation for my business.'
  );
  const whatsappUrl = `https://wa.me/${phone}?text=${defaultText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with NovaSpark"
      title="Chat on WhatsApp"
      className="whatsapp-glass-float fixed bottom-6 right-6 z-40 group relative flex items-center justify-center w-14 h-14 rounded-full p-1 bg-white/25 backdrop-blur-xl border border-white/50 shadow-[0_14px_34px_-6px_rgba(18,140,126,0.55),0_6px_16px_-4px_rgba(0,0,0,0.28),inset_0_1px_1px_rgba(255,255,255,0.7)] hover:-translate-y-1.5 hover:scale-110 active:scale-95 transition-all duration-300 ease-out focus:outline-none"
    >
      {/* Ambient pulse halo */}
      <span className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/25 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

      {/* 3D Frosted Emerald Glass Sphere */}
      <span className="relative flex items-center justify-center w-full h-full rounded-full bg-gradient-to-br from-[#34E878]/95 via-[#25D366]/90 to-[#128C7E]/95 shadow-[inset_0_2px_5px_rgba(255,255,255,0.7),inset_0_-4px_8px_rgba(7,68,58,0.5)] border border-white/40 overflow-hidden transition-transform duration-300 group-hover:rotate-[-8deg]">
        {/* Specular top glass highlight */}
        <span className="pointer-events-none absolute top-0.5 inset-x-2 h-4 rounded-full bg-gradient-to-b from-white/75 to-transparent" />
        {/* Authentic WhatsApp Icon SVG */}
        <svg
          className="relative z-10 w-6 h-6 fill-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.42-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4.01.57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.13.07.75-.18 1.45z" />
        </svg>
      </span>
    </a>
  );
}
