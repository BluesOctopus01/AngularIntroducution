export interface ProductCard {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}
export interface ProductCardsResponse {
  products: ProductCard[];
}
