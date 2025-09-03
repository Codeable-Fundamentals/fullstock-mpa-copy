import * as categoryService from "../services/categoryService.js";
import * as cartService from "../services/cartService.js";

export default async function sharedDataMiddleware(req, res, next) {
  try {
    // Obtener categorías para la navegación
    const categories = await categoryService.getAllCategories();

    // Obtener información del carrito
    const cart = await cartService.getCart(req.session.id);

    // Calcular la cantidad de artículos en el carrito para el contador
    const cartItemCount = cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    );

    // Establecer variables locales para las plantillas
    res.locals.user = req.session.user || null;
    res.locals.activePage = null;
    res.locals.categories = categories;
    res.locals.cartItemCount = cartItemCount;
    res.locals.cart = cart;
    next();
  } catch (error) {
    next(error);
  }
}
