export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  priceDiscount?: number;
  description?: string;
  reference?: string;
  rating?: number; // ex: 4.7
  stars?: number;  // ex: 4
  images?: string[]; // galeria
};
