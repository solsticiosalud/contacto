import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants/contact';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function CtaSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="consulta"
      ref={ref}
      className="bg-[#A8B8A0]/30 py-16 sm:py-20 lg:py-24"
    >
      <div
        className={`reveal mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#FAF8F3] px-6 py-12 text-center shadow-[0_18px_40px_-18px_rgba(93,81,72,0.14)] sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#E8D5D0]/45 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#A8B8A0]/25 blur-2xl"
          />

          <div className="relative mx-auto max-w-xl">
            <h2 className="font-serif text-2xl font-medium text-[#433932] sm:text-3xl lg:text-4xl">
              ¿Necesitás acompañamiento?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#5D5148] sm:text-lg">
              Estoy acá para escucharte y acompañarte. Podés escribirme para realizar una consulta
              o conocer más sobre mi espacio.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#7D9275] px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5C6F55] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C6F55] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Escribirme por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
