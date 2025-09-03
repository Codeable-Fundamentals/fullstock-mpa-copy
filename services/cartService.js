import * as cartRepository from "../repositories/cartRepository.js";
import * as productRepository from "../repositories/productRepository.js";
import { BadRequest } from "../utils/errors.js";

export async function getCart(sessionId) {
  const cart = await cartRepository.findOrCreateCart(sessionId);
  return populateCartItems(cart);
}

export async function addItemToCart(productId, sessionId) {
  if (!sessionId) {
    throw new BadRequest("Session ID is required");
  }

  productId = parseInt(productId);

  // Validate product exists
  const product = await productRepository.findById(productId);
  if (!product) {
    throw new BadRequest(`Product not found`);
  }

  const cart = await cartRepository.findOrCreateCart(sessionId);

  // Check if product already exists
  const existingItemIndex = cart.items.findIndex(
    (item) => item.productId === productId
  );

  if (existingItemIndex !== -1) {
    cart.items[existingItemIndex].quantity += 1;
  } else {
    cart.items.push({ productId, quantity: 1 });
  }

  // Update cart
  await cartRepository.updateCartItems(cart.id, cart.items);

  return populateCartItems(cart);
}

export async function removeItemFromCart(productId, sessionId) {
  if (!sessionId) {
    throw new BadRequest("Session ID is required");
  }

  productId = parseInt(productId);

  const cart = await cartRepository.findOrCreateCart(sessionId);

  // Find the item
  const existingItemIndex = cart.items.findIndex(
    (item) => item.productId === productId
  );

  // Early return if item not found in cart
  if (existingItemIndex === -1) {
    return populateCartItems(cart);
  }

  // Decrease quantity
  cart.items[existingItemIndex].quantity -= 1;

  // Remove item if quantity reaches 0
  if (cart.items[existingItemIndex].quantity <= 0) {
    cart.items.splice(existingItemIndex, 1);
  }

  // Update cart
  await cartRepository.updateCartItems(cart.id, cart.items);

  return populateCartItems(cart);
}

export async function deleteItemFromCart(productId, sessionId) {
  if (!sessionId) {
    throw new BadRequest("Session ID is required");
  }

  productId = parseInt(productId);

  const cart = await cartRepository.findOrCreateCart(sessionId);

  // Filter out the item to remove
  cart.items = cart.items.filter((item) => item.productId !== productId);

  // Update cart
  await cartRepository.updateCartItems(cart.id, cart.items);

  return populateCartItems(cart);
}

async function populateCartItems(cart) {
  if (!cart.items || cart.items.length === 0) {
    return { ...cart, items: [], totalAmount: 0 };
  }

  const productIds = cart.items.map((item) => item.productId);
  const allProducts = await productRepository.findAll();

  // Filter products that are in the cart
  const cartProducts = allProducts.filter((product) =>
    productIds.includes(product.id)
  );

  // Create enriched items with product details
  const enrichedItems = cart.items.map((item) => {
    const product = cartProducts.find((p) => p.id === item.productId);
    return {
      ...item,
      product,
      subtotal: product.price * item.quantity,
    };
  });

  // Calculate total amount
  const totalAmount = enrichedItems.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  return {
    ...cart,
    items: enrichedItems,
    totalAmount,
  };
}
