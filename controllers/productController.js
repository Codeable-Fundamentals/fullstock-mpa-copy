import * as productService from "../services/productService.js";

export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);

    res.render("product", {
      title: product.title,
      product,
    });
  } catch (error) {
    next(error);
  }
}
