export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
  category: string;
  rating: number;
}

export type OrderType = 'delivery' | 'pickup';