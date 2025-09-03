import { readDb } from "../data/db.js";
import { DatabaseError } from "../utils/errors.js";

export async function findAll() {
  try {
    const db = await readDb();
    return db.categories;
  } catch (error) {
    throw new DatabaseError("Failed to retrieve categories", error);
  }
}

export async function findBySlug(slug) {
  try {
    const db = await readDb();
    return db.categories.find((category) => category.slug === slug);
  } catch (error) {
    throw new DatabaseError(
      `Failed to retrieve category by slug '${slug}'`,
      error
    );
  }
}
