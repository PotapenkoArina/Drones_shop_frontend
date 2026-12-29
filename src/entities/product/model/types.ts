export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  // Є лише у товару зі знижкою
  oldPrice?: number;
}