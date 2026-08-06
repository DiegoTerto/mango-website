import React from 'react';
import { Sparkles, Sun, ShieldCheck, Heart, HeartHandshake, Zap, UtensilsCrossed } from 'lucide-react';
import mangoFoodTruckImg from '../assets/images/mango_food_truck_1786023712315.jpg';

export const Diferenciais: React.FC = () => {
  const items = [
    {
      icon: <UtensilsCrossed className="w-7 h-7 text-amber-600" />,
      title: 'Frutas Fatiadas na Hora',
      description: 'Nenhum pedaço pré-cortado há horas. Suas frutas são preparadas no momento exato do pedido para garantir crocância máxima.'
    },
    {
      icon: <Sun className="w-7 h-7 text-orange-600" />,
      title: 'Sabor Tropical Exclusivo',
      description: 'Receitas balanceadas que unem a acidez do limão, o aroma do orange pepper e o sal temperado na medida certa.'
    },
    {
      icon: <Zap className="w-7 h-7 text-amber-500" />,
      title: 'Praticidade no Copo',
      description: 'Embalagem alta performance pronta para levar para a praia, orla, parque ou curtir com a galera sem sujeira.'
    },
    {
      icon: <HeartHandshake className="w-7 h-7 text-emerald-600" />,
      title: 'Atendimento Ágil no Truck',
      description: 'Equipe super alto astral e produção ultra rápida para você não perder tempo em filas durante o seu passeio.'
    }
  ];

  return (
    <section id="diferenciais" className="py-16 lg:py-24 bg-[#FFF9E6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Frame with Food Truck Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-gradient-to-br from-[#FFD54F]/30 via-[#FFF9E6] to-[#FFB300]/20 p-8 sm:p-12 rounded-3xl border border-[#FFD54F]/80 shadow-md mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="px-4 py-1.5 rounded-full bg-[#FFEB3B] text-[#E65100] font-fredoka font-black text-xs uppercase tracking-wider border border-[#FFB300]">
              A Experiência ManGo
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#2D241E] font-fredoka tracking-tight">
              Temperou, Virou ManGo! Por que todo mundo é apaixonado?
            </h2>
            <p className="text-base text-[#2D241E]/80 font-medium leading-relaxed">
              O food truck ManGo nasceu com o propósito de transformar o hábito de comer frutas em um momento divertido, saboroso e inesquecível.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2D241E]">
                <span className="w-3 h-3 rounded-full bg-[#4CAF50]" aria-hidden="true" />
                <span>Zero Açúcares Adicionados no Blend Salgado</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-[#2D241E]">
                <span className="w-3 h-3 rounded-full bg-[#FF6D00]" aria-hidden="true" />
                <span>Opções Cítricas, Picantes e Doces</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-16/9 sm:aspect-4/3">
              <img
                src={mangoFoodTruckImg}
                alt="Food Truck ManGo em atendimento presencial na orla"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-fredoka font-bold text-lg">Nosso Food Truck em Ação 🚚✨</p>
                <p className="text-xs text-[#FFD54F]">Venha nos visitar na Orla!</p>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-[#FFD54F]/60 shadow-xs hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFD54F]/20 flex items-center justify-center mb-5 border border-[#FFD54F]/40">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold font-fredoka text-[#2D241E] mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2D241E]/80 leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
