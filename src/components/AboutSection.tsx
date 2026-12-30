import aboutImage from '../assets/about-maternal-hands.jpg';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { BotanicalDivider, BotanicalSprig } from './BotanicalAccent';

export function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="sobre-mi"
      ref={ref}
      className="relative bg-white/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Column */}
          <div className="order-2 mx-auto w-full max-w-sm sm:max-w-md lg:order-1 lg:col-span-5 lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-[#F5F0E8] sm:-inset-4"
              />
              <BotanicalSprig className="pointer-events-none absolute -bottom-6 -left-6 z-10 h-24 w-24 -scale-x-100 opacity-75" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E8D5D0]/60 shadow-[0_12px_32px_-12px_rgba(93,81,72,0.12)]">
                <img
                  src={aboutImage}
                  alt="Ilustración artesanal de corazones en tonos verde salvia y beige sobre papel texturado"
                  className="aspect-[4/5] w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#7D9275] uppercase">
              Sobre mí
            </span>

            <h2 className="mt-2 font-serif text-2xl font-medium text-[#433932] sm:text-3xl lg:text-4xl">
              Hola, soy Victoria
            </h2>

            <div className="my-5 flex justify-start">
              <BotanicalDivider className="h-5 w-36" />
            </div>

            <div className="space-y-4 rounded-3xl border border-[#F5F0E8] bg-[#FAF8F3] p-6 shadow-2xs sm:p-8">
              <p className="text-base leading-relaxed text-[#5D5148] sm:text-lg">
                Soy Médica especialista en Medicina General y Familiar, Puericultora, con formación
                en adolescencia, desarrollo infantil, salud sexual y reproductiva.
              </p>
              <p className="text-base leading-relaxed text-[#5D5148] sm:text-lg">
                La Medicina General y Familiar aborda la salud en todas las etapas de la vida:
                desde el nacimiento, infancia, adolescencia, la adultez y las personas mayores,
                contemplando también los vínculos y los contextos.
              </p>
              <p className="text-base leading-relaxed text-[#5D5148] sm:text-lg">
                Esta formación me permite ofrecer un espacio donde cada integrante de la familia
                pueda acercarse con sus preguntas, inquietudes y necesidades.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
