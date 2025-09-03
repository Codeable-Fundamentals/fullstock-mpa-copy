import * as productRepository from "../repositories/productRepository.js";

export async function getProductById(id) {
  const productId = parseInt(id);
  const product = await productRepository.findById(productId);

  if (!product) {
    throw new Error(`Product with ID ${id} not found`);
  }

  return product;
}

export async function getProductsByCategoryId(categoryId, filters = {}) {
  const products = await productRepository.findByCategoryId(categoryId);

  // Apply price filters if provided
  return filterProductsByPrice(products, filters);
}

function filterProductsByPrice(products, filters) {
  let filtered = [...products];

  if (filters.minPrice) {
    const min = parseFloat(filters.minPrice);
    filtered = filtered.filter((product) => product.price >= min);
  }

  if (filters.maxPrice) {
    const max = parseFloat(filters.maxPrice);
    filtered = filtered.filter((product) => product.price <= max);
  }

  return filtered;
}
