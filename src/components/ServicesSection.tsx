import { Baby, Heart, Stethoscope, Users } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ServiceItem {
  title: string;
  description: string;
  icon: typeof Baby;
  accentBg: string;
  accentIcon: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Puericultura y lactancia',
    description:
      'Acompañamiento durante el embarazo, la lactancia, el nacimiento y los primeros tiempos de crianza.',
    icon: Baby,
    accentBg: 'bg-[#E8D5D0]/45',
    accentIcon: 'text-[#5D5148]',
  },
  {
    title: 'Desarrollo infantil',
    description:
      'Seguimiento y evaluación del desarrollo. Orientación sobre crianza, alimentación y estimulación del desarrollo sensoriomotor.',
    icon: Heart,
    accentBg: 'bg-[#A8B8A0]/25',
    accentIcon: 'text-[#5C6F55]',
  },
  {
    title: 'Salud sexual y reproductiva',
    description:
      'Sexualidad, anticoncepción, salud menstrual, embarazo y planificación reproductiva. Un espacio para consultar y tomar decisiones informadas.',
    icon: Stethoscope,
    accentBg: 'bg-[#F5F0E8]',
    accentIcon: 'text-[#7D9275]',
  },
  {
    title: 'Salud integral',
    description:
      'Atención médica en todas las etapas de la vida: infancia, adolescencia, adultez y personas mayores.',
    icon: Users,
    accentBg: 'bg-[#E8D5D0]/35',
    accentIcon: 'text-[#5C6F55]',
  },
];

export function ServicesSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="acompanamiento"
      ref={ref}
      className="bg-[#F5F0E8]/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#7D9275] uppercase">
            Áreas de cuidado
          </span>
          <h2 className="mt-2 font-serif text-2xl font-medium text-[#433932] sm:text-3xl lg:text-4xl">
            Acompañamiento
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5D5148] sm:text-lg">
            Un abordaje cálido, cercano y respetuoso para cada momento de tu historia.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group rounded-3xl border border-[#A8B8A0]/25 bg-[#FAF8F3] p-6 shadow-[0_8px_24px_-12px_rgba(93,81,72,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A8B8A0]/60 hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(93,81,72,0.14)] sm:p-8"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${service.accentBg} ${service.accentIcon} transition-transform duration-300 group-hover:scale-105`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium text-[#433932]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-base leading-relaxed text-[#5D5148]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
