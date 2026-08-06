import React from 'react';
import { MapPin, Store, ExternalLink, Sparkles, Building2, Globe, HeartHandshake } from 'lucide-react';

export const ExpansionSection: React.FC = () => {
  const CITY_FORM_URL = 'https://forms.gle/sYeJ4hhjqHdku4N26';
  const STORE_FORM_URL = 'https://forms.gle/4Wv5Qqgz32qULRjm7';

  return (
    <section id="expansao" className="py-16 lg:py-24 bg-[#FFF9E6] relative overflow-hidden border-t border-[#FFD54F]/40">
      
      {/* Background Solar Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-[#FFD54F]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FF6D00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEB3B] text-[#E65100] font-extrabold text-xs uppercase tracking-wider mb-3 border border-[#FFB300]">
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            <span>Expansão & Parcerias</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2D241E] font-fredoka tracking-tight">
            Traga o ManGo para Perto de Você! 🥭✨
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#2D241E]/80 font-medium">
            Queremos levar o sabor autêntico das nossas frutas temperadas para mais lugares. Escolha como quer colaborar com a gente:
          </p>
        </div>

        {/* Two Main Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: ManGo na Minha Cidade */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-[#FFD54F] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative group">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-[#FFD54F]/30 text-[#E65100] font-fredoka font-black text-xs uppercase tracking-wider border border-[#FFB300]/50">
                  🌆 Rotas e Cidades
                </span>
                <div className="w-12 h-12 rounded-2xl bg-[#FF6D00]/10 text-[#FF6D00] flex items-center justify-center font-bold">
                  <Globe className="w-6 h-6" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#2D241E] font-fredoka tracking-tight mb-3">
                  Quero ManGo na Minha Cidade
                </h3>
                <p className="text-sm sm:text-base text-[#2D241E]/80 font-medium leading-relaxed">
                  Quer ver o nosso Food Truck circulando pelas praias, orlas, eventos e pontos turísticos da sua cidade? Preencha o formulário e indique onde você quer encontrar a melhor manga temperada do Brasil!
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm font-semibold text-[#2D241E]/90">
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
                  <span>Indique praias, praças e locais com forte movimento</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
                  <span>Ajude a mapear os próximos itinerários do truck</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
                  <span>Seja avisado quando estivermos na sua região!</span>
                </li>
              </ul>

            </div>

            <div className="pt-8 mt-6 border-t border-[#FFD54F]/40">
              <a
                href={CITY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-black text-base uppercase tracking-wider shadow-md hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer group-hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
                aria-label="Indicar minha cidade no formulário Google Forms (abre em nova aba)"
              >
                <span>INDICAR MINHA CIDADE</span>
                <ExternalLink className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

          </div>

          {/* Card 2: ManGo no Meu Estabelecimento */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-[#FFD54F] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative group">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-[#4CAF50]/15 text-[#2E7D32] font-fredoka font-black text-xs uppercase tracking-wider border border-[#4CAF50]/40">
                  🏪 Ponto Parceiro
                </span>
                <div className="w-12 h-12 rounded-2xl bg-[#4CAF50]/15 text-[#2E7D32] flex items-center justify-center font-bold">
                  <Building2 className="w-6 h-6" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#2D241E] font-fredoka tracking-tight mb-3">
                  Quero ManGo no Meu Estabelecimento
                </h3>
                <p className="text-sm sm:text-base text-[#2D241E]/80 font-medium leading-relaxed">
                  Possui um quiosque, bar, restaurante, pousada, praia privativa, academia ou espaço cultural? Torne-se um parceiro e ofereça aos seus clientes a refrescância irresistível do ManGo!
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm font-semibold text-[#2D241E]/90">
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
                  <span>Receba a estrutura completa do nosso Food Truck</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
                  <span>Atraia novos clientes e agregue um produto exclusivo</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
                  <span>Opção para eventos privados, pop-ups e parcerias fixas</span>
                </li>
              </ul>

            </div>

            <div className="pt-8 mt-6 border-t border-[#FFD54F]/40">
              <a
                href={STORE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-[#4CAF50] hover:bg-[#388E3C] text-white font-black text-base uppercase tracking-wider shadow-md hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer group-hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4CAF50] focus-visible:ring-offset-2"
                aria-label="Cadastrar meu estabelecimento no formulário Google Forms (abre em nova aba)"
              >
                <span>CADASTRAR MEU ESTABELECIMENTO</span>
                <ExternalLink className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
