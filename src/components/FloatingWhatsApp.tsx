import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants/contact';

export function FloatingWhatsApp() {
  return (
    <>
      {/* Desktop & Tablet floating button */}
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a María Victoria Girard por WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#7D9275] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(92,111,85,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5C6F55] hover:shadow-[0_14px_32px_-6px_rgba(92,111,85,0.55)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C6F55] sm:inline-flex"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile fixed bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A8B8A0]/30 bg-[#FAF8F3]/95 px-4 py-2.5 backdrop-blur-md sm:hidden">
        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#7D9275] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors active:scale-[0.98] active:bg-[#5C6F55]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Contactarme por WhatsApp</span>
        </a>
      </div>
    </>
  );
}
