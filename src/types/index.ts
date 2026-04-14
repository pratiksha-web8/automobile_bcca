export interface CarItem {
  id: number;
  brand: string;
  name: string;
  type: string;
  year: number;
  rating: number;
  price: number;
  tags: string[];
  emoji: string;
  image: string;
}

export type View = 'home' | 'login' | 'cars' | 'services';
