import React from 'react';
import { Logo } from './Logo';
import { MapPin, Clock, Instagram, Heart, ArrowUp, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D241E] text-[#FFF9E6] pt-16 pb-12 relative overflow-hidden border-t-4 border-[#FF6D00]">
      
      {/* Solar Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FFB300]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF9E6]/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-block bg-[#FFF9E6] p-2 rounded-2xl">
              <Logo size="md" variant="sticker" />
            </div>
            <p className="text-sm text-[#FFF9E6]/80 max-w-sm font-medium leading-relaxed">
              O food truck referência em frutas tropicais temperadas fatiadas na hora. Sabor autêntico, azedinho na medida e refrescância pura!
            </p>

            {/* Social Media Links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com/mangtruck"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-[#FF6D00] text-[#FFF9E6] hover:text-white flex items-center gap-2 transition-all duration-300 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
                aria-label="Instagram @mangtruck (abre em nova aba)"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>@mangtruck</span>
              </a>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#FFB300] text-[#FFF9E6] hover:text-[#2D241E] flex items-center justify-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]"
                aria-label="Abrir localização no Google Maps (abre em nova aba)"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-fredoka font-bold text-lg text-[#FFB300] uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm text-[#FFF9E6]/80 font-medium">
              <li>
                <a href="#cardapio" className="hover:text-[#FFB300] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]">
                  Cardápio em 3 Passos
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-[#FFB300] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]">
                  Por que ManGo?
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#FFB300] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]">
                  Avaliações de Clientes
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-[#FFB300] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]">
                  Pontos e Horários
                </a>
              </li>
              <li>
                <a href="#expansao" className="hover:text-[#FFB300] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]">
                  Expansão & Parcerias
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Contacts */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-fredoka font-bold text-lg text-[#FFB300] uppercase tracking-wider">
              Informações do Food Truck
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#FFF9E6]/80 font-medium">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FFB300] shrink-0 mt-1" aria-hidden="true" />
                <span>Atendimento itinerante na Orla, Parques e Praias da Cidade.</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4 text-[#4CAF50] shrink-0" aria-hidden="true" />
                <span>Atendimento presencial diretamente em nosso balcão.</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#FF6D00] shrink-0" aria-hidden="true" />
                <span>Terça a Domingo: 10:00 às 22:00</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF9E6]/60 font-medium">
          <p>© {new Date().getFullYear()} ManGo Food Truck. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            <span>Desenvolvido com Sabor Tropical</span>
            <Heart className="w-3.5 h-3.5 text-[#FF6D00] fill-[#FF6D00]" aria-hidden="true" />
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFF9E6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]"
            aria-label="Voltar para o topo da página"
          >
            <span>Voltar ao Topo</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
};
