export interface FruitOption {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  popular?: boolean;
}

export interface CombinationOption {
  id: string;
  name: string;
  ingredients: string[];
  description: string;
  isBestSeller?: boolean;
  flavorProfile: 'salgado' | 'citrico' | 'picante' | 'doce';
}

export interface ToppingOption {
  id: string;
  name: string;
  category: 'tempero' | 'molho' | 'doce';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
  favoriteOrder: string;
}

export interface TruckLocation {
  day: string;
  spotName: string;
  address: string;
  time: string;
  status: 'active' | 'upcoming' | 'closed';
}

export interface CustomOrder {
  fruitId: string;
  combinationId: string;
  toppings: string[];
  size: 'P' | 'M' | 'G';
  observations: string;
}
