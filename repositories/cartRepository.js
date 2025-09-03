import { readDb, writeDb, getNextId } from "../data/db.js";
import { DatabaseError } from "../utils/errors.js";

export async function findOrCreateCart(sessionId) {
  if (!sessionId) {
    throw new Error("Session ID is required");
  }

  try {
    const db = await readDb();
    let cart = db.carts.find((cart) => cart.sessionId === sessionId);

    if (!cart) {
      cart = {
        id: getNextId(db.carts),
        sessionId,
        items: [],
      };
      db.carts.push(cart);
      await writeDb(db);
    }

    return cart;
  } catch (error) {
    throw new DatabaseError("Failed to find or create cart", error);
  }
}

export async function updateCartItems(cartId, items) {
  try {
    const db = await readDb();

    const index = db.carts.findIndex((c) => c.id === cartId);

    if (index !== -1) {
      // Only update the items array, preserving other cart properties
      db.carts[index].items = items;
      await writeDb(db);
      return db.carts[index];
    }

    throw new Error(`Cart with ID ${cartId} not found`);
  } catch (error) {
    throw new DatabaseError(`Failed to update items in cart ${cartId}`, error);
  }
}

export async function clearCart(sessionId) {
  try {
    const db = await readDb();

    const cart = db.carts.find((cart) => cart.sessionId === sessionId);

    if (cart) {
      cart.items = [];
      await writeDb(db);
    }
  } catch (error) {
    throw new DatabaseError(`Failed to clear cart: ${error.message}`);
  }
}
