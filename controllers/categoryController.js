import * as categoryService from "../services/categoryService.js";
import * as productService from "../services/productService.js";

export async function getProductsByCategory(req, res, next) {
  try {
    const { categorySlug } = req.params;
    const { minPrice, maxPrice } = req.query;

    // Get category by slug
    const category = await categoryService.getCategoryBySlug(categorySlug);

    // Get products for this category with optional price filters
    const products = await productService.getProductsByCategoryId(category.id, {
      minPrice,
      maxPrice,
    });

    res.render("category", {
      title: category.title,
      category,
      products,
      activePage: category.slug,
      filters: {
        minPrice: minPrice || "",
        maxPrice: maxPrice || "",
      },
    });
  } catch (error) {
    next(error);
  }
}
