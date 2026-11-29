import type { Product, ProductCategory } from "./Product";
export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getByCategory(category: ProductCategory | "todas"): Promise<Product[]>;
}
