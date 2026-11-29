export type ProductCategory = "semanal" | "diaria" | "estudiante" | "mensual" | "metas" | "creativa";
export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  color: "pink" | "mint" | "yellow" | "purple" | "coral" | "lilac";
  badge?: "Más vendida" | "Favorita" | "Nueva";
  featured?: boolean;
  etsyUrl?: string;
}
