export type DietaryType = 'veg' | 'non-veg' | 'egg';

export interface MenuVariant {
  label: string; // e.g., "Veg" | "Non-Veg"
  price: number;
  dietary: DietaryType;
}

export interface ChoiceGroup {
  title: string;       // e.g., "Choice of Paratha (Pick 1)"
  options: string[];   // e.g., ["2 Aloo Paratha", "2 Gobi Paratha", "2 Paneer Paratha"]
  note?: string;       // e.g., "Served with fresh curd & house pickle"
}

export interface MenuItem {
  id: number;
  categoryId: string;
  name: string;
  description?: string;        // Short, mouthwatering 1-line hook shown on the card
  choiceGroups?: ChoiceGroup[]; // Detailed breakdown shown when customer taps the item
  includedSides?: string;      // e.g., "Served with fresh curd & house pickle"
  price?: number;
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