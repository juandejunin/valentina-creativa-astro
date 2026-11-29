import type { ProductCategory } from "../domain/Product";
import type { ProductRepository } from "../domain/ProductRepository";
import { products } from "./data/products";
export class LocalProductRepository implements ProductRepository {
  async getAll() { return products; }
  async getByCategory(category: ProductCategory | "todas") {
    return category === "todas" ? products : products.filter((product) => product.category === category);
  }
}
