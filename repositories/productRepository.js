import { readDb } from "../data/db.js";
import { DatabaseError } from "../utils/errors.js";

export async function findAll() {
  try {
    const db = await readDb();
    return db.products;
  } catch (error) {
    throw new DatabaseError("Failed to retrieve products", error);
  }
}

export async function findByCategoryId(categoryId) {
  try {
    const db = await readDb();
    return db.products.filter((product) => product.categoryId === categoryId);
  } catch (error) {
    throw new DatabaseError(
      `Failed to retrieve products for category ${categoryId}`,
      error
    );
  }
}

export async function findById(productId) {
  try {
    const db = await readDb();
    return db.products.find((product) => product.id === productId);
  } catch (error) {
    throw new DatabaseError(
      `Failed to retrieve product with ID ${productId}`,
      error
    );
  }
}
