export type MenuCategoryId =
  | 'pizza-grill'
  | 'burgers'
  | 'pasta'
  | 'wings-snacks'
  | 'fries-sides'
  | 'rolls-wraps'
  | 'brownies'
  | 'sundaes'
  | 'cupcakes'
  | 'cookies'
  | 'desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface ItemVariant {
  id: string;
  label: string;
  price: number | null;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description?: string;
  price: number | null;
  variants?: ItemVariant[];
  priceNote?: string;
  image: string;
}

export interface DealItem {
  id: string;
  name: string;
  includes: string[];
  price: number | null;
  variants?: ItemVariant[];
  image: string;
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  categoryLabel: string;
  variantLabel?: string;
  unitPrice: number | null;
  quantity: number;
  image: string;
}

export type ServiceType = 'Dine In' | 'Take Away' | 'Home Delivery';
