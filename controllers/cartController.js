import * as cartService from "../services/cartService.js";

export async function getCart(req, res, next) {
  res.render("cart", {
    title: "Tu carrito",
    activePage: "cart",
  });
}

export async function addItem(req, res, next) {
  try {
    const { productId } = req.body;

    await cartService.addItemToCart(productId, req.session.id);

    // Obtener el referer (de donde vino la petición) o usar /cart como alternativa
    const referer = req.get("Referer") || "/cart";

    res.redirect(referer);
  } catch (error) {
    next(error);
  }
}

export async function removeItem(req, res, next) {
  try {
    const { productId } = req.body;

    await cartService.removeItemFromCart(productId, req.session.id);

    res.redirect("/cart");
  } catch (error) {
    next(error);
  }
}

export async function deleteItem(req, res, next) {
  try {
    const { productId } = req.body;

    await cartService.deleteItemFromCart(productId, req.session.id);

    res.redirect("/cart");
  } catch (error) {
    next(error);
  }
}
