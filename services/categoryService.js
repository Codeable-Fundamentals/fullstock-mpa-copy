import * as categoryRepository from "../repositories/categoryRepository.js";
import { NotFoundError } from "../utils/errors.js";

export async function getAllCategories() {
  return await categoryRepository.findAll();
}

export async function getCategoryBySlug(slug) {
  const category = await categoryRepository.findBySlug(slug);

  if (!category) {
    throw new NotFoundError(`Category with slug ${slug} not found`);
  }

  return category;
}
