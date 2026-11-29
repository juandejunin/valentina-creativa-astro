import type { ProductCategory } from "../domain/Product";
import type { ProductRepository } from "../domain/ProductRepository";
export function createGetProducts(repository: ProductRepository) {
  return {
    execute: (category: ProductCategory | "todas" = "todas") => repository.getByCategory(category)
  };
}
