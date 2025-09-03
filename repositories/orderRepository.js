import { readDb, writeDb } from "../data/db.js";
import { DatabaseError } from "../utils/errors.js";

export async function createOrder(orderData) {
  try {
    const db = await readDb();

    // Generate a unique order number
    const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const newOrder = {
      id: db.orders.length + 1,
      orderNumber,
      ...orderData,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    db.orders.push(newOrder);
    await writeDb(db);

    return newOrder;
  } catch (error) {
    throw new DatabaseError(`Failed to create order: ${error.message}`);
  }
}

export async function getOrderByOrderNumber(orderNumber) {
  try {
    const db = await readDb();
    return db.orders.find((order) => order.orderNumber === orderNumber);
  } catch (error) {
    throw new DatabaseError(`Failed to get order by number: ${error.message}`);
  }
}
