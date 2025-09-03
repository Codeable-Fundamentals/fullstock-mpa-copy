import * as orderRepository from "../repositories/orderRepository.js";
import * as cartService from "./cartService.js";
import * as cartRepository from "../repositories/cartRepository.js";
import { BadRequest, NotFoundError, AuthError } from "../utils/errors.js";

export async function createOrderFromCart(orderData, sessionId) {
  const {
    email,
    firstName,
    lastName,
    company,
    address,
    city,
    country,
    region,
    zipCode,
    phone,
  } = orderData;

  // Get cart by sessionId
  const cart = await cartService.getCart(sessionId);

  if (!cart.items || cart.items.length === 0) {
    throw new BadRequest("Cannot create order with empty cart");
  }

  // Transform cart items into order items with full product details
  const orderItems = cart.items.map((item) => {
    return {
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      imageUrl: item.product.imgSrc,
      quantity: item.quantity,
      subtotal: item.subtotal,
    };
  });

  // Calculate order total (without tax or shipping)
  const total = cart.totalAmount;

  // Create order data
  const orderDetails = {
    email,
    sessionId,
    shipping: {
      firstName,
      lastName,
      company: company || null,
      phone: phone || null,
      address,
      city,
      region,
      zipCode,
      country,
    },
    items: orderItems,
    total,
  };

  // Create order
  const newOrder = await orderRepository.createOrder(orderDetails);

  // Clear the cart
  await cartRepository.clearCart(sessionId);

  return newOrder;
}

export async function getOrderByOrderNumber(orderNumber, sessionId) {
  const order = await orderRepository.getOrderByOrderNumber(orderNumber);

  if (!order) {
    throw new NotFoundError(`Order ${orderNumber} not found`);
  }

  if (order.sessionId !== sessionId) {
    throw new AuthError("You are not authorized to view this order");
  }

  return order;
}
