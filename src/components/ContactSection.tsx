import { ExternalLink, Instagram, MapPin, MessageCircle, Phone, Video } from 'lucide-react';
import { CONTACT_INFO } from '../constants/contact';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { BotanicalDivider } from './BotanicalAccent';

export function ContactSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="contacto"
      ref={ref}
      className="bg-white/70 pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24"
    >
      <div
        className={`reveal mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="text-center">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#7D9275] uppercase">
            Contacto
          </span>
          <h2 className="mt-2 font-serif text-2xl font-medium text-[#433932] sm:text-3xl lg:text-4xl">
            Estamos en contacto
          </h2>
          <div className="mt-4 flex justify-center">
            <BotanicalDivider className="h-5 w-36" />
          </div>
        </div>

        <div className="mt-10 rounded-[2rem] border border-[#A8B8A0]/30 bg-[#FAF8F3] p-6 shadow-[0_12px_32px_-16px_rgba(93,81,72,0.12)] sm:p-10">
          <div className="flex flex-col items-center text-center">
            <h3 className="font-serif text-2xl font-medium text-[#433932]">
              {CONTACT_INFO.name}
            </h3>
            <p className="mt-1.5 text-sm font-semibold tracking-wide text-[#7D9275] sm:text-base">
              {CONTACT_INFO.professionsFull}
            </p>

            {/* Consultas Online y Presenciales */}
            <div className="mt-8 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
              {/* Online */}
              <div className="flex flex-col items-center justify-between rounded-2xl border border-[#F5F0E8] bg-white p-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#A8B8A0]/20 text-[#5C6F55]">
                    <Video className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-3 text-xs font-bold tracking-wider text-[#7D9275] uppercase">
                    Consultas Online
                  </span>
                  <p className="mt-2 text-lg font-semibold text-[#433932]">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#5D5148]/80">
                    Atención por videollamada
                  </p>
                </div>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#7D9275] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5C6F55] hover:shadow-sm active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C6F55]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Online</span>
                </a>
              </div>

              {/* Presencial */}
              <div className="flex flex-col items-center justify-between rounded-2xl border border-[#F5F0E8] bg-white p-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8D5D0]/55 text-[#5D5148]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-3 text-xs font-bold tracking-wider text-[#7D9275] uppercase">
                    Consultas Presenciales
                  </span>
                  <p className="mt-2 font-serif text-base font-medium text-[#433932]">
                    {CONTACT_INFO.presencial.clinic}
                  </p>
                  <p className="mt-1 text-sm text-[#5D5148]">
                    {CONTACT_INFO.presencial.address}
                  </p>
                  <a
                    href={CONTACT_INFO.presencial.phoneHref}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C6F55] hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{CONTACT_INFO.presencial.phoneDisplay}</span>
                  </a>
                </div>

                <a
                  href={CONTACT_INFO.presencial.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#7D9275] bg-[#FAF8F3] px-5 py-2.5 text-sm font-semibold text-[#5C6F55] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7D9275] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C6F55]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Presencial</span>
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="mt-5 flex w-full max-w-2xl flex-col items-center justify-between gap-4 rounded-2xl border border-[#F5F0E8] bg-white px-6 py-5 sm:flex-row">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8D5D0]/55 text-[#5D5148]">
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <span className="block text-xs font-bold tracking-wider text-[#7D9275] uppercase">
                    Instagram
                  </span>
                  <span className="block text-base font-semibold text-[#433932]">
                    {CONTACT_INFO.instagramHandle}
                  </span>
                </div>
              </div>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#A8B8A0]/70 bg-white px-6 py-2.5 text-sm font-semibold text-[#5D5148] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7D9275] hover:bg-[#F5F0E8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D9275] sm:w-auto"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#7D9275]" aria-hidden="true" />
                <span>Seguir en Instagram</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-14 max-w-6xl border-t border-[#F5F0E8] px-4 pt-8 pb-24 text-center sm:px-6 sm:pb-10 lg:px-8">
        <p className="font-serif text-sm text-[#5D5148]">
          {CONTACT_INFO.name} · {CONTACT_INFO.professionsFull}
        </p>
        <p className="mt-1.5 text-xs text-[#7D9275]">
          Salud integral, sexualidad y bienestar en cada etapa de la vida.
        </p>
      </footer>
    </section>
  );
}
