import { FruitOption, CombinationOption, ToppingOption, Testimonial, TruckLocation } from '../types';
import mangoHeroCupImg from '../assets/images/mango_hero_cup_1786023687703.jpg';
import mangoFruitCupsImg from '../assets/images/mango_fruit_cups_1786023700441.jpg';

export const FRUITS: FruitOption[] = [
  {
    id: 'manga',
    name: 'ManGo Manga',
    subtitle: 'A grande estrela tropical',
    image: mangoHeroCupImg,
    description: 'Manga verdinha ou no ponto perfeito, fatiada em tiras suculentas e firmes que absorvem cada gota de tempero.',
    popular: true
  },
  {
    id: 'maca-verde',
    name: 'ManGo Maçã Verde',
    subtitle: 'Crocância cítrica inigualável',
    image: mangoFruitCupsImg,
    description: 'Fatias de maçã verde super crocantes com o equilíbrio exato do azedinho com nossos temperos especiais.',
    popular: false
  },
  {
    id: 'abacaxi',
    name: 'ManGo Abacaxi',
    subtitle: 'Doçura & Refrescância',
    image: mangoFruitCupsImg,
    description: 'Cubos de abacaxi maduro e bem fresco. A combinação perfeita de caldo doce com a acidez do limão e pimentas.',
    popular: false
  }
];

export const COMBINATIONS: CombinationOption[] = [
  {
    id: 'classica',
    name: 'ManGo Clássica',
    isBestSeller: true,
    ingredients: ['Sal', 'Suco de limão', 'Lemon pepper', 'Orange pepper'],
    description: 'O sabor lendário que conquistou a cidade! Explosão cítrica e salgadinha na medida exata.',
    flavorProfile: 'citrico'
  },
  {
    id: 'tropical',
    name: 'ManGo Tropical',
    isBestSeller: false,
    ingredients: ['Sal', 'Suco de limão', 'Orange pepper'],
    description: 'Suave, aromático e ultra refrescante. Ideal para quem busca um toque sutil de pimenta laranja.',
    flavorProfile: 'salgado'
  },
  {
    id: 'picante',
    name: 'ManGo Picante',
    isBestSeller: false,
    ingredients: ['Sal', 'Suco de limão', 'Lemon pepper', 'Páprica picante', 'Tajín'],
    description: 'Para quem ama um toque caliente! Mistura mexicana com tajín autêntico e páprica picante.',
    flavorProfile: 'picante'
  },
  {
    id: 'doce',
    name: 'ManGo Doce',
    isBestSeller: false,
    ingredients: ['Sal', 'Suco de limão', 'Leite condensado'],
    description: 'Surpreendente contraste do azedo do limão com a cremosidade do leite condensado e uma pitada de sal.',
    flavorProfile: 'doce'
  }
];

export const TOPPINGS: ToppingOption[] = [
  { id: 'lemon-pepper', name: 'Lemon Pepper', category: 'tempero' },
  { id: 'orange-pepper', name: 'Orange Pepper', category: 'tempero' },
  { id: 'paprica', name: 'Páprica Picante', category: 'tempero' },
  { id: 'tajin', name: 'Tajín Mexicano', category: 'tempero' },
  { id: 'vinagre', name: 'Toque de Vinagre', category: 'tempero' },
  { id: 'leite-condensado', name: 'Leite Condensado', category: 'doce' },
  { id: 'mel', name: 'Mel Puro', category: 'doce' },
  { id: 'molho-picante', name: 'Molho Picante Especial', category: 'molho' }
];

export const SIZES = [
  { id: 'P', name: 'Copo P (300ml)', price: 14.00, desc: 'Ideal para um snack rápido' },
  { id: 'M', name: 'Copo M (500ml)', price: 20.00, desc: 'O tamanho mais pedido!', popular: true },
  { id: 'G', name: 'Copo G (700ml)', price: 26.00, desc: 'Para compartilhar ou matar a vontade' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Mariana Costa',
    role: 'Cliente Fiel',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    comment: 'Gente, a Manga com Tajín e Lemon Pepper é indescritível! Passo no Food Truck toda semana na saída da praia. É viciante, super leve e ultra saboroso!',
    rating: 5,
    favoriteOrder: 'ManGo Manga + Combinação Picante'
  },
  {
    id: '2',
    name: 'Rafael Mendes',
    role: 'Entusiasta de Street Food',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    comment: 'O melhor achado da cidade! A maçã verde crocante com a combinação clássica é sensacional. O atendimento no truck é super rápido e astral!',
    rating: 5,
    favoriteOrder: 'ManGo Maçã Verde + Combinação Clássica'
  },
  {
    id: '3',
    name: 'Beatriz Vasconcelos',
    role: 'Influenciadora Gastronômica',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    comment: 'Visual impecável para fotos e um sabor surpreendente! O toque do limão com orange pepper no abacaxi é absurdo de gostoso. Nota 10/10!',
    rating: 5,
    favoriteOrder: 'ManGo Abacaxi + Combinação Tropical'
  },
  {
    id: '4',
    name: 'Thiago Oliveira',
    role: 'Cliente do WhatsApp',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    comment: 'Pedi pelo botão do WhatsApp e retirei sem filas no truck. O copo G vem super bem servido, fruta geladinha e temperada no ponto certo!',
    rating: 5,
    favoriteOrder: 'ManGo Manga + Adicional de Mel e Tajín'
  }
];

export const TRUCK_LOCATIONS: TruckLocation[] = [
  {
    day: 'Terça a Sexta',
    spotName: 'Praça Central da Orla',
    address: 'Av. Beira Mar, nº 1200 - Quiosque 4',
    time: '14:00 às 22:00',
    status: 'active'
  },
  {
    day: 'Sábados',
    spotName: 'Parque das Águas',
    address: 'Entrada Principal do Parque',
    time: '10:00 às 20:00',
    status: 'active'
  },
  {
    day: 'Domingos e Feriados',
    spotName: 'Praia do Sol',
    address: 'Próximo à Arena de Esportes',
    time: '10:00 às 19:00',
    status: 'active'
  }
];

export const WHATSAPP_NUMBER = '5511999999999'; // Can be customized or clicked
