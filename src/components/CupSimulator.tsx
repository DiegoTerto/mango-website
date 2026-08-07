import React, { useState } from 'react';
import { FRUITS, COMBINATIONS, TOPPINGS, SIZES } from '../data/menu';
import { Check, RefreshCw, CupSoda, MessageSquare } from 'lucide-react';

export const CupSimulator: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedFruit, setSelectedFruit] = useState<string>('manga');
  const [selectedCombo, setSelectedCombo] = useState<string>('classica');
  const [selectedToppings, setSelectedToppings] = useState<string[]>(['tajin', 'lemon-pepper']);
  const [observations, setObservations] = useState<string>('');

  // Helper getters
  const currentFruit = FRUITS.find((f) => f.id === selectedFruit) || FRUITS[0];
  const currentCombo = COMBINATIONS.find((c) => c.id === selectedCombo) || COMBINATIONS[0];
  const currentSize = SIZES.find((s) => s.id === selectedSize) || SIZES[1];

  const toggleTopping = (toppingId: string) => {
    setSelectedToppings((prev) =>
      prev.includes(toppingId)
        ? prev.filter((id) => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  const handleReset = () => {
    setSelectedSize('M');
    setSelectedFruit('manga');
    setSelectedCombo('classica');
    setSelectedToppings(['tajin', 'lemon-pepper']);
    setObservations('');
  };

  return (
    <div id="simulador" className="bg-[#FFF9E6] rounded-3xl border-2 border-[#FFD54F] p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
      {/* Tropical background blur effects */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6D00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFD54F]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Simulator Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEB3B] text-[#E65100] font-extrabold text-xs uppercase tracking-wider mb-3">
          <CupSoda className="w-4 h-4 text-[#FF6D00]" />
          <span>Simulador de Montagem Interativo</span>
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#2D241E] font-fredoka tracking-tight">
          Crie Sua Combinação Perfeita
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#2D241E]/80 font-medium">
          Escolha o tamanho, a fruta fresca, o blend de temperos e seus adicionais preferidos em tempo real!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: BUILDER CONTROLS */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* STEP 1: TAMANHO DO COPO (NO PRICES) */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#FF6D00] mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#FF6D00] text-white flex items-center justify-center text-[10px]">1</span>
              Tamanho do Copo:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {SIZES.map((size) => {
                const isSelected = selectedSize === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size.id)}
                    className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] ${
                      isSelected
                        ? 'border-[#FF6D00] bg-[#FF6D00] text-white shadow-md scale-105 font-black'
                        : 'border-[#FFD54F] bg-white text-[#2D241E] hover:border-[#FFB300] font-bold'
                    }`}
                  >
                    <div className="text-sm font-fredoka">{size.name}</div>
                    <div className={`text-[11px] mt-0.5 ${isSelected ? 'text-white/90' : 'text-[#2D241E]/70'}`}>
                      {size.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: ESCOLHA A FRUTA BASE */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#FF6D00] mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#FF6D00] text-white flex items-center justify-center text-[10px]">2</span>
              Fruta Base:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {FRUITS.map((fruit) => {
                const isSelected = selectedFruit === fruit.id;
                return (
                  <button
                    key={fruit.id}
                    type="button"
                    onClick={() => setSelectedFruit(fruit.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] ${
                      isSelected
                        ? 'border-[#FF6D00] bg-[#FFF9E6] ring-2 ring-[#FF6D00]/30 shadow-md font-black'
                        : 'border-[#FFD54F]/70 bg-white hover:border-[#FFB300]'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#FFD54F]">
                      <img src={fruit.image} alt={fruit.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-xs font-fredoka font-bold text-[#2D241E]">{fruit.name}</div>
                      <div className="text-[10px] text-[#FF6D00] font-bold">{fruit.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: COMBINAÇÃO DE TEMPEROS */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#FF6D00] mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#FF6D00] text-white flex items-center justify-center text-[10px]">3</span>
              Combinação de Temperos (Blend):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COMBINATIONS.map((combo) => {
                const isSelected = selectedCombo === combo.id;
                return (
                  <button
                    key={combo.id}
                    type="button"
                    onClick={() => setSelectedCombo(combo.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] ${
                      isSelected
                        ? 'border-[#FF6D00] bg-[#FFF9E6] ring-2 ring-[#FF6D00]/30 shadow-md'
                        : 'border-[#FFD54F]/70 bg-white hover:border-[#FFB300]'
                    }`}
                  >
                    {combo.isBestSeller && (
                      <span className="absolute top-2.5 right-2.5 bg-[#FF6D00] text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                        Favorito 🔥
                      </span>
                    )}
                    <div className="text-sm font-fredoka font-bold text-[#2D241E]">{combo.name}</div>
                    <div className="text-[11px] text-[#2D241E]/75 mt-1 leading-tight">{combo.description}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 4: ADICIONAIS / TOPPINGS */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-[#FF6D00] mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#FF6D00] text-white flex items-center justify-center text-[10px]">4</span>
              Adicionais & Toppings Opcionais:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TOPPINGS.map((topping) => {
                const isChecked = selectedToppings.includes(topping.id);
                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() => toggleTopping(topping.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] ${
                      isChecked
                        ? 'border-[#FF6D00] bg-[#FF6D00] text-white shadow-xs'
                        : 'border-[#FFD54F] bg-white text-[#2D241E] hover:border-[#FFB300]'
                    }`}
                  >
                    <span className="truncate pr-1">{topping.name}</span>
                    <span
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                        isChecked ? 'bg-white text-[#FF6D00] border-white' : 'border-[#FFD54F] bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 5: OBSERVAÇÕES */}
          <div>
            <label htmlFor="sim-obs" className="block text-xs font-black uppercase tracking-wider text-[#FF6D00] mb-2 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Observações ou Preferências (Opcional):
            </label>
            <input
              id="sim-obs"
              type="text"
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Ex: Capricha no limão, pouco sal, bastante Tajín..."
              className="w-full px-4 py-3 rounded-xl border-2 border-[#FFD54F] bg-white text-xs sm:text-sm text-[#2D241E] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
            />
          </div>

          {/* RESET BUTTON */}
          <div className="flex justify-start pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#FFD54F] text-[#2D241E]/80 hover:text-[#FF6D00] hover:border-[#FF6D00] text-xs font-bold transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Limpar Seleção</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: LIVE VISUAL CUP PREVIEW */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#FFD54F]/30 via-white to-[#FFF9E6] p-6 rounded-3xl border-2 border-[#FFD54F] shadow-lg sticky top-24 space-y-6">
          
          <div className="text-center">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#FF6D00] bg-[#FFEB3B] px-3 py-1 rounded-full">
              Pré-Visualização do Seu Copo
            </span>
            <h4 className="text-xl font-black text-[#2D241E] font-fredoka mt-2">
              {currentFruit.name} ({currentSize.id})
            </h4>
            <p className="text-xs text-[#2D241E]/70 font-medium">
              Combinação {currentCombo.name}
            </p>
          </div>

          {/* Graphic Cup Illustration */}
          <div className="relative mx-auto my-4 w-48 h-64 flex items-center justify-center">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-[#FFD54F]/40 rounded-full blur-xl pointer-events-none" />

            {/* Simulated Glass Cup Container */}
            <div className={`relative transition-all duration-300 border-4 border-[#2D241E]/15 rounded-b-3xl rounded-t-lg bg-gradient-to-b from-white/80 to-[#FFD54F]/30 shadow-2xl overflow-hidden flex flex-col justify-end p-2 ${
              selectedSize === 'P' ? 'w-36 h-48' : selectedSize === 'M' ? 'w-42 h-56' : 'w-48 h-60'
            }`}>
              
              {/* Cup Top Lip */}
              <div className="absolute top-0 left-0 right-0 h-4 bg-white/90 border-b-2 border-[#2D241E]/10 rounded-t-lg flex items-center justify-center">
                <span className="text-[8px] font-black uppercase text-[#FF6D00] tracking-wider">ManGo Official</span>
              </div>

              {/* Toppings / Spices Sprinkle Layer */}
              <div className="absolute top-6 left-2 right-2 flex flex-wrap gap-1 z-10 justify-center">
                {selectedToppings.slice(0, 4).map((tId) => {
                  const topping = TOPPINGS.find((t) => t.id === tId);
                  return (
                    <span key={tId} className="bg-[#FF6D00] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-xs animate-bounce">
                      ✨ {topping?.name}
                    </span>
                  );
                })}
              </div>

              {/* Fruit Layer Visual */}
              <div className="w-full h-3/4 rounded-b-2xl overflow-hidden relative border border-white/60">
                <img
                  src={currentFruit.image}
                  alt={currentFruit.name}
                  className="w-full h-full object-cover filter brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2">
                  <span className="text-white font-fredoka font-bold text-xs drop-shadow-md">
                    {currentFruit.name}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Ingredients Summary List */}
          <div className="bg-white p-4 rounded-2xl border border-[#FFD54F]/70 space-y-2.5">
            <div className="text-xs font-black uppercase text-[#2D241E] flex items-center justify-between border-b border-amber-100 pb-2">
              <span>Resumo dos Ingredientes:</span>
              <span className="text-[#FF6D00] font-fredoka">{currentSize.name}</span>
            </div>

            <div className="space-y-1.5 text-xs text-[#2D241E]">
              <div className="flex items-center gap-2 font-bold">
                <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
                <span>Fruta: <strong className="text-[#E65100]">{currentFruit.name}</strong></span>
              </div>
              <div className="flex items-center gap-2 font-bold">
                <span className="w-2 h-2 rounded-full bg-[#FF9800]" />
                <span>Blend: <strong className="text-[#E65100]">{currentCombo.name}</strong></span>
              </div>
              {selectedToppings.length > 0 && (
                <div className="flex items-start gap-2 font-medium text-xs pt-1 border-t border-amber-100">
                  <span className="w-2 h-2 rounded-full bg-[#4CAF50] mt-1 shrink-0" />
                  <div>
                    <span className="font-bold">Adicionais:</span>{' '}
                    <span className="text-[#2D241E]/90">
                      {selectedToppings.map((id) => TOPPINGS.find((t) => t.id === id)?.name).join(', ')}
                    </span>
                  </div>
                </div>
              )}
              {observations.trim() && (
                <div className="text-[11px] text-[#2D241E]/80 italic pt-1 border-t border-amber-100">
                  "{observations.trim()}"
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
