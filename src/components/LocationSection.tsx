import React from 'react';
import { TRUCK_LOCATIONS } from '../data/menu';
import { MapPin, Clock, Navigation } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="localizacao" className="py-16 lg:py-24 bg-[#FFF9E6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4CAF50]/15 text-[#2E7D32] font-extrabold text-xs uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#2E7D32]" />
            <span>PONTOS & HORÁRIOS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2D241E] font-fredoka tracking-tight">
            Onde Encontrar Nosso Food Truck 🚚📍
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#2D241E]/80 font-medium">
            Acompanhe nossa agenda semanal e venha buscar seu copo geladinho e temperado na hora!
          </p>
        </div>

        {/* Schedule & Location Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Schedule Column */}
          <div className="lg:col-span-7 space-y-4">
            {TRUCK_LOCATIONS.map((loc, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-[#FFD54F]/70 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-0.5 rounded-full bg-[#FFEB3B] text-[#E65100] font-black text-xs uppercase">
                      {loc.day}
                    </span>
                  </div>
                  <h3 className="font-fredoka font-bold text-xl text-[#2D241E] pt-1">
                    {loc.spotName}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2D241E]/80 flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6D00] shrink-0" />
                    <span>{loc.address}</span>
                  </p>
                </div>

                <div className="sm:text-right shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-[#FFD54F]/40">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#2D241E] mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#FF6D00]" />
                    <span>{loc.time}</span>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-black text-xs uppercase tracking-wider transition-colors w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
                    aria-label={`Abrir ${loc.spotName} no Google Maps (abre em nova aba)`}
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir no GPS</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Right Map Preview Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#FFD54F]/20 to-[#FFB300]/15 p-6 sm:p-8 rounded-3xl border border-[#FFD54F]/70 shadow-md space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#FF6D00] text-white">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-fredoka font-bold text-xl text-[#2D241E]">
                  Próximo ao Mar & Áreas Verdes
                </h3>
                <p className="text-xs text-[#2D241E]/80 font-medium">
                  Estacionamos sempre nos melhores pontos para o seu passeio.
                </p>
              </div>
            </div>

            {/* Simulated Map Visual */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-md bg-[#FFD54F]/30 h-64 flex items-center justify-center text-center p-4">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&auto=format&fit=crop&q=80"
                alt="Mapa do Food Truck"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#2D241E]/30" />
              <div className="relative z-10 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#FFD54F] text-[#2D241E] shadow-xl max-w-xs">
                <span className="text-2xl mb-1 block">🚚📍</span>
                <p className="font-fredoka font-bold text-sm">Food Truck ManGo</p>
                <p className="text-[11px] text-[#2D241E]/80">Orla Principal • Av. Beira Mar</p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
