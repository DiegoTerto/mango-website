import React, { useState } from 'react';
import { TRUCK_LOCATIONS } from '../data/menu';
import { MapPin, Clock, Calendar, Navigation, PartyPopper, Check, X, Send } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [eventData, setEventData] = useState({
    name: '',
    phone: '',
    date: '',
    guests: '50',
    type: 'Aniversário'
  });
  const [eventSubmitted, setEventSubmitted] = useState(false);

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEventSubmitted(true);
  };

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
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
                    <span className="text-xs text-[#2E7D32] font-bold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                      Atendimento Ativo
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

          {/* Right Map Preview Card & Event CTA */}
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
            <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-md bg-[#FFD54F]/30 h-52 flex items-center justify-center text-center p-4">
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

            {/* Private Events Banner */}
            <div className="bg-white p-5 rounded-2xl border border-[#FFD54F]/60 space-y-3">
              <div className="flex items-center gap-2 text-[#FF6D00] font-fredoka font-bold text-lg">
                <PartyPopper className="w-5 h-5" />
                <span>Leve o ManGo para o Seu Evento!</span>
              </div>
              <p className="text-xs text-[#2D241E]/80 font-medium leading-relaxed">
                Aniversários, casamentos, eventos corporativos e festas na praia. Levamos a estrutura completa do truck para surpreender seus convidados!
              </p>
              <button
                onClick={() => setEventModalOpen(true)}
                className="w-full py-3 rounded-xl bg-[#2D241E] hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
              >
                <span>Solicitar Orçamento de Evento</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* EVENT MODAL */}
      {eventModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
        >
          <div className="bg-[#FFF9E6] rounded-3xl p-6 sm:p-8 max-w-md w-full border-2 border-[#FFD54F] shadow-2xl relative">
            <button
              onClick={() => setEventModalOpen(false)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-[#FFD54F]/30 hover:bg-[#FFD54F]/60 text-[#2D241E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Fechar formulário de orçamento de evento"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#FF6D00] text-white flex items-center justify-center mx-auto mb-3 shadow-md" aria-hidden="true">
                <PartyPopper className="w-6 h-6" />
              </div>
              <h3 id="event-modal-title" className="font-fredoka font-bold text-2xl text-[#2D241E]">
                ManGo no Seu Evento 🎉
              </h3>
              <p className="text-xs text-[#2D241E]/80 font-medium">
                Preencha os dados e nossa equipe entrará em contato para o seu orçamento!
              </p>
            </div>

            {eventSubmitted ? (
              <div className="text-center py-6 space-y-4" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-full bg-[#4CAF50]/20 text-[#2E7D32] flex items-center justify-center mx-auto" aria-hidden="true">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-bold text-[#2D241E] text-base">Solicitação de Orçamento Enviada!</p>
                <p className="text-xs text-[#2D241E]/70 font-medium">
                  Obrigado! Entraremos em contato no telefone fornecido para agendar o Food Truck no seu evento.
                </p>
                <button
                  onClick={() => {
                    setEventSubmitted(false);
                    setEventModalOpen(false);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#2D241E] text-white text-xs font-bold uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00]"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <form onSubmit={handleEventSubmit} className="space-y-4">
                <div>
                  <label htmlFor="event-name" className="block text-xs font-bold text-[#2D241E] uppercase mb-1">Seu Nome:</label>
                  <input
                    id="event-name"
                    type="text"
                    required
                    value={eventData.name}
                    onChange={(e) => setEventData({ ...eventData, name: e.target.value })}
                    placeholder="Ex: Carlos Silva"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#FFD54F] bg-white text-sm text-[#2D241E] focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                  />
                </div>

                <div>
                  <label htmlFor="event-phone" className="block text-xs font-bold text-[#2D241E] uppercase mb-1">Telefone de Contato:</label>
                  <input
                    id="event-phone"
                    type="tel"
                    required
                    value={eventData.phone}
                    onChange={(e) => setEventData({ ...eventData, phone: e.target.value })}
                    placeholder="(11) 99999-9999"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#FFD54F] bg-white text-sm text-[#2D241E] focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="event-date" className="block text-xs font-bold text-[#2D241E] uppercase mb-1">Data do Evento:</label>
                    <input
                      id="event-date"
                      type="date"
                      required
                      value={eventData.date}
                      onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#FFD54F] bg-white text-xs text-[#2D241E] focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-type" className="block text-xs font-bold text-[#2D241E] uppercase mb-1">Tipo de Evento:</label>
                    <select
                      id="event-type"
                      value={eventData.type}
                      onChange={(e) => setEventData({ ...eventData, type: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#FFD54F] bg-white text-xs text-[#2D241E] focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                    >
                      <option>Aniversário</option>
                      <option>Casamento</option>
                      <option>Corporativo</option>
                      <option>Festa Privada</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="event-guests" className="block text-xs font-bold text-[#2D241E] uppercase mb-1">Estimativa de Convidados:</label>
                  <select
                    id="event-guests"
                    value={eventData.guests}
                    onChange={(e) => setEventData({ ...eventData, guests: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#FFD54F] bg-white text-sm text-[#2D241E] focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                  >
                    <option value="30 a 50">30 a 50 pessoas</option>
                    <option value="50 a 100">50 a 100 pessoas</option>
                    <option value="100 a 200">100 a 200 pessoas</option>
                    <option value="200+">Mais de 200 pessoas</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-extrabold text-sm uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6D00] focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar Solicitação de Orçamento</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
