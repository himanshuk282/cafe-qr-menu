export type DietaryType = 'veg' | 'non-veg' | 'egg';

export interface MenuVariant {
  label: string; // e.g., "Veg" | "Non-Veg"
  price: number;
  dietary: DietaryType;
}

export interface MenuItem {
  id: number;
  categoryId: string;
  name: string;
  description?: string;
  price?: number; // Used when single price
  variants?: MenuVariant[]; // Used for items with Veg/Non-Veg pricing (e.g. Pasta)
  dietary: DietaryType;
  isAvailable: boolean;
  isMostOrdered?: boolean;
  isRecommended?: boolean;
  imageUrl?: string; // Maps to /public/images/menu/<filename>.webp
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  name: string;
  subtitle?: string;
  addOns?: { name: string; price: number }[];
}