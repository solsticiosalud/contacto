import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants/contact';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#A8B8A0]/20 bg-[#FAF8F3]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D9275]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8D5D0]/55 text-[#5C6F55] transition-transform duration-300 group-hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path
                d="M12 20V7M12 14C8.5 13.5 6 10.8 6 7.5C9.2 7.8 11.5 10.2 12 14ZM12 11C15.5 10.5 18 7.8 18 4.5C14.8 4.8 12.5 7.2 12 11Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-base font-medium text-[#433932] sm:text-lg">
              {CONTACT_INFO.name}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#7D9275] sm:hidden">
              Médica Generalista · Puericultora
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          <a
            href="#sobre-mi"
            className="text-sm font-medium text-[#5D5148] transition-colors hover:text-[#5C6F55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D9275]"
          >
            Sobre mí
          </a>
          <a
            href="#acompanamiento"
            className="text-sm font-medium text-[#5D5148] transition-colors hover:text-[#5C6F55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D9275]"
          >
            Acompañamiento
          </a>
          <a
            href="#contacto"
            className="text-sm font-medium text-[#5D5148] transition-colors hover:text-[#5C6F55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D9275]"
          >
            Contacto
          </a>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#7D9275] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#5C6F55] hover:shadow-sm active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C6F55]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </nav>

        <a
          href="#contacto"
          className="inline-flex min-h-[40px] items-center rounded-full border border-[#A8B8A0]/50 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#5D5148] transition-colors hover:bg-[#F5F0E8] active:scale-[0.98] md:hidden"
        >
          Contacto
        </a>
      </div>
    </header>
  );
}
