import React, { useState } from 'react';
import { FRUITS, COMBINATIONS, TOPPINGS } from '../data/menu';
import { Sparkles, Check, AlertTriangle, Flame, MapPin } from 'lucide-react';
import { CombinationOption, FruitOption } from '../types';
import { CupSimulator } from './CupSimulator';

export const MenuSection: React.FC = () => {
  const [selectedFruitId, setSelectedFruitId] = useState<string>('manga');

  return (
    <section id="cardapio" className="py-16 lg:py-24 bg-[#FFF9E6] relative overflow-hidden">
      
      {/* Decorative background tropical elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFD54F]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF6D00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEB3B] text-[#E65100] font-extrabold text-xs uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6D00]" />
            <span>Cardápio Oficial ManGo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2D241E] font-fredoka tracking-tight">
            Monte o Copo Perfeito em <span className="text-[#FF6D00]">3 Passos Simples</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#2D241E]/80 font-medium">
            Siga os passos do nosso cardápio original e descubra a explosão de sabores que conquistou o litoral!
          </p>
        </div>

        {/* PASSO 1: ESCOLHA A SUA FRUTA */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="flex items-center justify-center w-10 h-10 rounded-2xl bg-[#FF6D00] text-white font-black text-xl font-fredoka shadow-md">
              1
            </span>
            <div>
              <h3 className="text-2xl font-black text-[#2D241E] font-fredoka">
                Escolha a sua fruta:
              </h3>
              <p className="text-xs sm:text-sm text-[#2D241E]/70 font-medium">Frutas ultra frescas selecionadas diariamente</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="group" aria-label="Seleção de frutas">
            {FRUITS.map((fruit: FruitOption) => {
              const isSelected = selectedFruitId === fruit.id;
              return (
                <div
                  key={fruit.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Selecionar fruta ${fruit.name}`}
                  onClick={() => setSelectedFruitId(fruit.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedFruitId(fruit.id);
                    }
                  }}
                  className={`group relative bg-white rounded-3xl p-6 border-2 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'border-[#FF6D00] ring-4 ring-[#FF6D00]/15 bg-[#FFF9E6]'
                      : 'border-[#FFD54F]/60 hover:border-[#FFB300]'
                  }`}
                >
                  {fruit.popular && (
                    <span className="absolute top-4 right-4 z-20 bg-[#FF6D00] text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      Popular 🥭
                    </span>
                  )}

                  <div className="w-full h-48 rounded-2xl overflow-hidden mb-5 bg-[#FFD54F]/20 relative">
                    <img
                      src={fruit.image}
                      alt={fruit.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-white font-fredoka font-bold text-lg drop-shadow-md">
                      {fruit.name}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-[#2D241E] font-fredoka mb-1">
                    {fruit.name}
                  </h4>
                  <p className="text-xs font-bold text-[#FF6D00] mb-2">
                    {fruit.subtitle}
                  </p>
                  <p className="text-sm text-[#2D241E]/80 leading-relaxed font-medium">
                    {fruit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* PASSO 2: ESCOLHA A COMBINAÇÃO */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="flex items-center justify-center w-10 h-10 rounded-2xl bg-[#FF9800] text-white font-black text-xl font-fredoka shadow-md">
              2
            </span>
            <div>
              <h3 className="text-2xl font-black text-[#2D241E] font-fredoka">
                Escolha a combinação:
              </h3>
              <p className="text-xs sm:text-sm text-[#2D241E]/70 font-medium">Nossos blends artesanais de temperos e especiarias</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMBINATIONS.map((combo: CombinationOption) => (
              <div
                key={combo.id}
                className={`relative bg-white rounded-3xl p-6 border-2 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between ${
                  combo.isBestSeller
                    ? 'border-[#FF6D00] bg-gradient-to-b from-[#FFD54F]/20 to-white ring-4 ring-[#FF6D00]/15'
                    : 'border-[#FFD54F]/60 hover:border-[#FFB300]'
                }`}
              >
                {combo.isBestSeller && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20 bg-[#FF6D00] text-white border-2 border-white font-fredoka font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#FFD54F] fill-[#FFD54F]" />
                    <span>O Mais Vendido</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3 pt-1">
                    <h4 className="text-xl font-black text-[#2D241E] font-fredoka">
                      {combo.name}
                    </h4>
                  </div>

                  <p className="text-xs text-[#2D241E]/70 mb-4 font-medium leading-relaxed">
                    {combo.description}
                  </p>

                  <div className="space-y-1.5 mb-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6D00]">Ingredientes:</p>
                    {combo.ingredients.map((ing, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#2D241E]">
                        <Check className="w-3.5 h-3.5 text-[#4CAF50] shrink-0" />
                        <span>{ing}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#localizacao"
                  className={`w-full py-3 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2 ${
                    combo.isBestSeller
                      ? 'bg-[#FF6D00] hover:bg-[#E65100] text-white shadow-md'
                      : 'bg-[#FFD54F]/30 hover:bg-[#FFD54F]/50 text-[#E65100]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Provar no Food Truck</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* PASSO 3: ESCOLHA SEU ADICIONAL */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex items-center justify-center w-10 h-10 rounded-2xl bg-[#4CAF50] text-white font-black text-xl font-fredoka shadow-md">
              3
            </span>
            <div>
              <h3 className="text-2xl font-black text-[#2D241E] font-fredoka">
                Escolha seu adicional:
              </h3>
              <p className="text-xs sm:text-sm text-[#2D241E]/70 font-medium">Turbine seu copo com extras especiais</p>
            </div>
          </div>

          <div className="bg-[#FFD54F]/20 rounded-3xl p-6 sm:p-8 border border-[#FFD54F]/60">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {TOPPINGS.map((topping) => (
                <div
                  key={topping.id}
                  className="bg-white rounded-2xl px-4 py-3 border border-[#FFD54F]/60 shadow-2xs flex items-center gap-3 text-[#2D241E] font-bold text-xs sm:text-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
                  <span>{topping.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SIMULADOR INTERATIVO DE MONTAGEM DO COPO (SEM PREÇOS) */}
        <div className="mb-16">
          <CupSimulator />
        </div>

        {/* ATENÇÃO ALÉRGICOS WARNING (EXACT PDF DISCLAIMER) */}
        <div className="bg-[#FFEB3B]/50 border-2 border-[#FFB300] rounded-2xl p-4 sm:p-5 flex items-start sm:items-center gap-4 text-[#2D241E] max-w-4xl mx-auto shadow-xs">
          <div className="p-2.5 rounded-xl bg-[#FF6D00] text-white shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-fredoka font-bold text-sm sm:text-base text-[#2D241E] uppercase tracking-wide">
              ATENÇÃO ALÉRGICOS:
            </h4>
            <p className="text-xs sm:text-sm text-[#2D241E]/90 font-medium">
              Todos os produtos podem conter traços de pimenta e outros condimentos. Se você possui alergias alimentares graves, informe nossa equipe no momento do pedido.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
