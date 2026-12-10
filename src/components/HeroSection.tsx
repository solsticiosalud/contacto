import { ArrowDown, MessageCircle } from 'lucide-react';
import heroImage from '../assets/hero-maternal-care.jpg';
import { CONTACT_INFO } from '../constants/contact';
import { BotanicalSprig } from './BotanicalAccent';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#FAF8F3] to-[#F5F0E8]/70 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle organic background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E8D5D0]/35 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#A8B8A0]/20 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Column — Mobile First */}
          <div className="order-1 text-center lg:col-span-7 lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A8B8A0]/40 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#5C6F55] shadow-2xs sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7D9275]" aria-hidden="true" />
              <span>{CONTACT_INFO.professionsHero}</span>
            </div>

            <p className="mb-2 font-serif text-lg font-medium text-[#7D9275] sm:text-xl">
              {CONTACT_INFO.name}
            </p>

            <h1 className="mx-auto max-w-xl font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#433932] sm:text-4xl lg:mx-0 lg:text-[2.85rem]">
              Un espacio de cuidado, escucha y acompañamiento
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#5D5148] sm:text-lg lg:mx-0">
              Acompañando la maternidad, la lactancia y el bienestar de cada familia desde el amor,
              el respeto y la confianza.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#7D9275] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5C6F55] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C6F55]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Contactarme por WhatsApp</span>
              </a>

              <a
                href="#sobre-mi"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#A8B8A0]/70 bg-white/85 px-6 py-3.5 text-base font-semibold text-[#5D5148] transition-all duration-200 hover:border-[#7D9275] hover:bg-[#F5F0E8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D9275]"
              >
                <span>Conocé mi espacio</span>
                <ArrowDown className="h-4 w-4 shrink-0 text-[#7D9275]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="order-2 mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.25rem] bg-[#E8D5D0]/45 blur-[1px] sm:-inset-4"
              />
              <BotanicalSprig className="pointer-events-none absolute -top-7 -right-6 z-10 h-24 w-24 opacity-80 sm:-top-8 sm:-right-8 sm:h-28 sm:w-28" />
              <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-[#F5F0E8] shadow-[0_16px_40px_-16px_rgba(93,81,72,0.16)]">
                <img
                  src={heroImage}
                  alt="Madre sosteniendo con ternura a su bebé junto a una ventana con luz cálida y natural"
                  className="aspect-[3/4] w-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
