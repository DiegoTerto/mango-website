import React from 'react';
import { Sparkles, MapPin, Star, Flame, ArrowRight, ShieldCheck, Utensils } from 'lucide-react';
import mangoHeroCupImg from '../assets/images/mango_hero_cup_1786023687703.jpg';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24 bg-gradient-to-b from-[#FFD54F]/20 via-[#FFF9E6] to-[#FFB300]/10">
      
      {/* Solar Accent Glow Backgrounds */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FFB300]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-[#FF6D00]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Action CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEB3B] border border-[#FFB300] text-[#E65100] font-bold text-xs sm:text-sm shadow-xs animate-bounce-slow">
              <span className="flex h-2 w-2 rounded-full bg-[#FF6D00] animate-pulse" />
              <span className="font-fredoka tracking-wide">TROPICAL & REFRESCANTE 🥭</span>
              <span className="hidden sm:inline text-[#2D241E]/70">• O Food Truck Mais Famoso da Orla</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2D241E] leading-[1.1] font-fredoka tracking-tight">
              A Explosão do <br />
              <span className="text-[#FF9800]">
                Sabor Tropical
              </span>{' '}
              em Cada Copo!
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-[#2D241E]/80 font-medium max-w-2xl leading-relaxed">
              Manga verde crocante, maçã verde e abacaxi suculento fatiados na hora com combinações exclusivas de <strong className="text-[#2D241E] font-extrabold">Lemon Pepper, Tajín, Molho Picante, Páprica e Leite Condensado</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#cardapio"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-black text-lg shadow-xl shadow-[#FF6D00]/25 transition-all transform hover:-translate-y-1 active:translate-y-0 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
              >
                <Utensils className="w-5 h-5 text-[#FFD54F]" aria-hidden="true" />
                <span>CONHECER O CARDÁPIO</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="#localizacao"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#FFD54F] hover:bg-[#FFB300] text-[#E65100] font-black text-base shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center border border-[#FFB300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
                <span>ONDE ENCONTRAR O TRUCK</span>
              </a>
            </div>

            {/* Quick Micro-Proofs */}
            <div className="pt-4 border-t border-amber-200/60 w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm font-semibold text-amber-900/80">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                </div>
                <div>
                  <div className="font-extrabold text-amber-950">4.9/5 Estrelas</div>
                  <div className="text-[11px] text-amber-800/70">+500 Avaliações</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-orange-100 text-orange-700">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <div className="font-extrabold text-amber-950">Frutas Frescas</div>
                  <div className="text-[11px] text-amber-800/70">Fatiadas na Hora</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="font-extrabold text-amber-950">100% Qualidade</div>
                  <div className="text-[11px] text-amber-800/70">Ingredientes Selecionados</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Asset & Floating Badges */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Outer Decorative Circle */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-300 via-orange-300 to-emerald-200 rounded-3xl transform rotate-3 scale-95 opacity-80 blur-xs" />

            {/* Main Hero Card Frame */}
            <div className="relative z-10 w-full max-w-lg bg-white p-3 sm:p-4 rounded-3xl shadow-2xl border border-amber-200/80 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 sm:aspect-square bg-amber-50">
                <img
                  src={mangoHeroCupImg}
                  alt="Copo ManGo de Manga Temperada"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Image Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-orange-500 text-white uppercase tracking-wider">
                      O Mais Vendido
                    </span>
                    <h3 className="text-lg font-bold font-fredoka mt-1">ManGo Clássica 🥭</h3>
                    <p className="text-xs text-amber-100">Sal + Suco de Limão + Lemon Pepper + Orange Pepper</p>
                  </div>
                </div>
              </div>

              {/* Floating Top Badge */}
              <div className="absolute -top-4 -right-4 bg-[#FFFBF5] px-4 py-2.5 rounded-2xl shadow-lg border border-amber-200 flex items-center gap-2 animate-float">
                <span className="text-2xl">🔥</span>
                <div>
                  <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">Combinação Secreta</p>
                  <p className="text-xs font-extrabold text-amber-950">Temperou, Virou ManGo!</p>
                </div>
              </div>

              {/* Floating Bottom Left Badge */}
              <div className="absolute -bottom-5 -left-4 bg-[#FFFBF5] px-4 py-2.5 rounded-2xl shadow-lg border border-amber-200 flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Cliente ManGo"
                    className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                    alt="Cliente ManGo"
                    className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                    alt="Cliente ManGo"
                    className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-center text-amber-500">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                  <p className="text-[11px] font-bold text-amber-950">+10.000 copos servidos!</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
