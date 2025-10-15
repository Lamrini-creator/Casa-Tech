
export enum Category {
  Laptops = 'PC Portables',
  Accessories = 'Accessoires',
  Components = 'Composants',
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: Category;
  description: string;
}
