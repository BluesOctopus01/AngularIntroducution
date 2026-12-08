export interface CreateProduct {
  title: string;
  price: number;
  description: string;
}

export interface Product extends CreateProduct {
  id: number;
}
