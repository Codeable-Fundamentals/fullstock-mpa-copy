import express from "express";
import * as homeController from "../controllers/homeController.js";
import * as categoryController from "../controllers/categoryController.js";
import * as productController from "../controllers/productController.js";
import * as cartController from "../controllers/cartController.js";
import * as orderController from "../controllers/orderController.js";

const router = express.Router();

// Home route
router.get("/", homeController.getHomePage);

// Product routes
router.get("/products/:id", productController.getProductById);

// Cart routes
router.get("/cart", cartController.getCart);
router.post("/cart/add-item", cartController.addItem);
router.post("/cart/remove-item", cartController.removeItem);
router.post("/cart/delete-item", cartController.deleteItem);

// Checkout and order routes
router.get("/checkout", orderController.getCheckoutForm);
router.post("/orders", orderController.createOrder);
router.get("/thank-you", orderController.getThankYouPage);

// Category routes
router.get("/:categorySlug", categoryController.getProductsByCategory);

export default router;
