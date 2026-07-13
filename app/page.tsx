'use client';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import VisionSection from '../components/VisionSection';
import ExperiencesSection from '../components/ExperiencesSection';
import LocationSection from '../components/LocationSection';
import SustainabilitySection from '../components/SustainabilitySection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink-deep text-sand-light overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <VisionSection />
        <ExperiencesSection />
        <LocationSection />
        <SustainabilitySection />
        <Footer />
      </main>
    </div>
  );
}
