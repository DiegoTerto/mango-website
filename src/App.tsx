import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Diferenciais } from './components/Diferenciais';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { ExpansionSection } from './components/ExpansionSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFBF5] text-amber-950 font-sans selection:bg-amber-200 selection:text-amber-900 overflow-x-hidden">
      {/* Sticky Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <MenuSection />
        <Diferenciais />
        <TestimonialsSection />
        <LocationSection />
        <ExpansionSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating Action Button */}
      <WhatsAppFloatingButton />
    </div>
  );
}
