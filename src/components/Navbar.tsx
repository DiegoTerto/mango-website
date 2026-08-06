import React, { useState } from 'react';
import { Logo } from './Logo';
import { MapPin, Menu, X, Sparkles, Utensils } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Cardápio', href: '#cardapio' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Onde Estamos', href: '#localizacao' },
    { name: 'Expansão & Parcerias', href: '#expansao' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFF9E6]/95 backdrop-blur-md border-b border-[#FFD54F]/40 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          
          {/* Logo */}
          <a
            href="#"
            className="flex items-center shrink-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
            aria-label="ManGo Food Truck - Voltar para o início"
          >
            <Logo size="sm" variant="sticker" />
          </a>

          {/* Desktop Nav Links */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-7 font-bold text-xs xl:text-sm tracking-wide"
            aria-label="Navegação principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#2D241E] hover:text-[#FF6D00] font-bold text-xs xl:text-sm transition-colors py-1 relative group whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6D00] transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Status Badge */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#4CAF50]/10 border border-[#4CAF50]/30 text-[#2E7D32] text-xs font-bold whitespace-nowrap">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4CAF50] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4CAF50]"></span>
              </span>
              <span>Truck Aberto Hoje</span>
            </div>

            {/* CTA Button */}
            <a
              href="#cardapio"
              className="inline-flex items-center gap-1.5 px-4 py-2 xl:px-5 xl:py-2.5 rounded-full bg-[#FF6D00] hover:bg-[#E65100] text-white font-extrabold text-xs xl:text-sm shadow-sm hover:scale-105 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
            >
              <Utensils className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
              <span>VER CARDÁPIO</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-amber-100/70 text-amber-900 hover:bg-amber-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-[#FFD54F]/60 bg-[#FFF9E6] px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200"
          aria-label="Navegação móvel"
        >
          <div className="flex items-center justify-between mb-4 px-3 py-2 rounded-xl bg-[#4CAF50]/10 text-[#2E7D32] text-xs font-bold">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#4CAF50] animate-pulse" aria-hidden="true" />
              <span>Food Truck Aberto na Orla</span>
            </div>
            <Sparkles className="w-3.5 h-3.5 text-[#2E7D32]" />
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-[#2D241E] font-bold hover:bg-[#FFD54F]/30 transition-colors text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#FFD54F]/60 flex flex-col gap-3">
            <a
              href="#cardapio"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-black text-base shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
            >
              <Utensils className="w-5 h-5" />
              <span>VER CARDÁPIO COMPLETO</span>
            </a>
            <a
              href="#localizacao"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFD54F]/30 text-[#E65100] font-bold text-sm hover:bg-[#FFD54F]/50 transition-colors border border-[#FFD54F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
            >
              <MapPin className="w-4 h-4 text-[#E65100]" />
              <span>ONDE ENCONTRAR O TRUCK</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
