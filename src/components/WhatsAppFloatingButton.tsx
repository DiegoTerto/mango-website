import React, { useState } from 'react';
import { MapPin, X, Utensils, Truck } from 'lucide-react';

export const WhatsAppFloatingButton: React.FC = () => {
  const [tooltipOpen, setTooltipOpen] = useState(true);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      
      {/* Floating Tooltip Bubble */}
      {tooltipOpen && (
        <div className="mb-3 bg-[#FFF9E6] p-3.5 rounded-2xl shadow-2xl border-2 border-[#FFD54F] max-w-xs text-[#2D241E] animate-bounce-slow relative">
          <button
            onClick={() => setTooltipOpen(false)}
            className="absolute -top-2.5 -left-2.5 w-6 h-6 bg-[#FFD54F] hover:bg-[#FFB300] rounded-full flex items-center justify-center text-[#2D241E] text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
            aria-label="Fechar aviso do Food Truck"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" aria-hidden="true" />
            <span className="font-fredoka font-bold text-xs text-[#2E7D32] uppercase">Truck Aberto Na Orla</span>
          </div>
          <p className="text-xs font-bold text-[#2D241E]">
            Atendimento presencial no balcão! Confira onde o Food Truck está hoje! 🥭🚚
          </p>
        </div>
      )}

      {/* Main Location Floating Button */}
      <a
        href="#localizacao"
        className="group relative flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#FF6D00] to-[#E65100] hover:from-[#E65100] hover:to-[#FF6D00] text-white font-extrabold shadow-xl shadow-[#FF6D00]/30 hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
        aria-label="Ver Localização do Food Truck ManGo"
      >
        <MapPin className="w-5 h-5 animate-bounce" aria-hidden="true" />
        <span className="font-fredoka text-sm tracking-wide">
          Onde Estamos 🚚
        </span>
      </a>

    </div>
  );
};
