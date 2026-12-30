import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CtaSection } from './components/CtaSection';
import { FallingLeaves } from './components/FallingLeaves';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#5D5148]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#7D9275] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir al contenido principal
      </a>

      <FallingLeaves />

      <Header />

      <main id="contenido-principal" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CtaSection />
        <ContactSection />
      </main>

      <FloatingWhatsApp />
    </div>
  );
}

export default App;
