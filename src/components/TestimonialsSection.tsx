import React from 'react';
import { TESTIMONIALS } from '../data/menu';
import { Star, Quote, Heart, ThumbsUp } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-gradient-to-b from-[#FFD54F]/15 via-[#FFF9E6] to-[#FFB300]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEB3B] text-[#E65100] font-extrabold text-xs uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-[#FF6D00] text-[#FF6D00]" />
            <span>Mais de 10.000 Copos Servidos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2D241E] font-fredoka tracking-tight">
            Quem Experimenta, Se Apaixona! ❤️
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#2D241E]/80 font-medium">
            Confira o que nossos clientes estão dizendo sobre a experiência do Food Truck ManGo.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-3xl border border-[#FFD54F]/70 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div
                  className="flex items-center gap-1 text-[#FFB300] mb-4"
                  aria-label={`Avaliação: ${review.rating} de 5 estrelas`}
                >
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-[#FFB300]" aria-hidden="true" />
                  ))}
                </div>

                {/* Comment */}
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-[#FFD54F]/50 absolute -top-3 -left-2 -z-0" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-[#2D241E]/90 font-medium relative z-10 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FFD54F]/40">
                {/* Favorite Order Badge */}
                <div className="mb-3 px-2.5 py-1 rounded-lg bg-[#FFF9E6] text-[11px] font-bold text-[#E65100] truncate border border-[#FFD54F]/40">
                  🥭 Pedido favorito: {review.favoriteOrder}
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={`Foto de ${review.name}`}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#FFB300]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-fredoka font-bold text-[#2D241E] text-sm">
                      {review.name}
                    </h4>
                    <p className="text-[11px] text-[#2D241E]/70 font-medium">
                      {review.role}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Social Proof Banner */}
        <div className="mt-12 bg-[#FF6D00] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0" aria-hidden="true">
              <ThumbsUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-fredoka font-bold text-xl sm:text-2xl text-white">
                Sua opinião vale muito para nós!
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-white/90">
                Já provou nosso ManGo? Marque a gente no Instagram @mangtruck!
              </p>
            </div>
          </div>
          <a
            href="https://instagram.com/mangtruck"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-[#2D241E] hover:bg-black text-white font-extrabold text-sm shrink-0 shadow-md transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FF6D00]"
            aria-label="Siga @mangtruck no Instagram (abre em nova aba)"
          >
            Siga @mangtruck 📸
          </a>
        </div>

      </div>
    </section>
  );
};
