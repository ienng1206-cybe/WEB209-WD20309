export interface IProduct {
  id: number;
  name: string;
  image: string;
  images?: string[]; // Support for multiple product images
  price: number;
  description: string;
  categoryId: number;
}

export type TProduct = Omit<IProduct, "id">;