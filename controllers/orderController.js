import * as orderService from "../services/orderService.js";
import { AuthError, BadRequest } from "../utils/errors.js";

const countryOptions = [
  { value: "AR", label: "Argentina" },
  { value: "BO", label: "Bolivia" },
  { value: "BR", label: "Brasil" },
  { value: "CL", label: "Chile" },
  { value: "CO", label: "Colombia" },
  { value: "CR", label: "Costa Rica" },
  { value: "CU", label: "Cuba" },
  { value: "DO", label: "República Dominicana" },
  { value: "EC", label: "Ecuador" },
  { value: "SV", label: "El Salvador" },
  { value: "GT", label: "Guatemala" },
  { value: "HT", label: "Haití" },
  { value: "HN", label: "Honduras" },
  { value: "MX", label: "México" },
  { value: "NI", label: "Nicaragua" },
  { value: "PA", label: "Panamá" },
  { value: "PY", label: "Paraguay" },
  { value: "PE", label: "Perú" },
  { value: "PR", label: "Puerto Rico" },
  { value: "UY", label: "Uruguay" },
  { value: "VE", label: "Venezuela" },
];

export async function getCheckoutForm(req, res, next) {
  // Get cart based on user or session
  const cart = res.locals.cart;

  // If cart is empty, redirect to cart
  if (!cart.items || cart.items.length === 0) {
    return res.redirect("/cart");
  }

  // Render checkout form
  res.render("checkout", {
    title: "Checkout",
    activePage: "checkout",
    options: countryOptions,
  });
}

export async function createOrder(req, res, next) {
  try {
    const order = await orderService.createOrderFromCart(
      req.body,
      req.session.id
    );

    res.redirect(`/thank-you?order=${order.orderNumber}`);
  } catch (error) {
    if (error instanceof BadRequest) {
      return res.render("checkout", {
        title: "Checkout",
        activePage: "checkout",
        formData: req.body,
        options: countryOptions,
        errors: {
          form: error.message,
        },
      });
    }
    next(error);
  }
}

export async function getThankYouPage(req, res, next) {
  try {
    const orderNumber = req.query.order;

    if (!orderNumber) {
      return res.redirect("/");
    }

    await orderService.getOrderByOrderNumber(orderNumber, req.session.id);

    res.render("thank-you", {
      title: "Confirmación de compra",
      activePage: "thank-you",
      orderNumber,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return res.redirect("/");
    }
    next(error);
  }
}
