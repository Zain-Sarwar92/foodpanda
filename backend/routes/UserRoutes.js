import express from "express";
const router = express.Router();

import { UserAuth } from "../middleware/UserAuth.js";

import {
  handleUserSignUp,
  handleUserLogIn,
  handleUserLogOut,
  checkout,
  trackOrder,
  handleAddToCart,
  handleRemoveCart,
  handleGetCartItems,
  getMe,
  handleGetAllProducts,
  handleGetProductById,
  handleGetProductsByCategory,
  handleGetFeaturedProducts,
  getMyOrders,
  clearCart,
} from "../controllers/UserController.js";

router.post("/signup", handleUserSignUp);
router.post("/login", handleUserLogIn);
router.post("/logout", UserAuth, handleUserLogOut);
router.get("/me", UserAuth, getMe);
router.post("/checkout", UserAuth, checkout);
router.post("/track", UserAuth, trackOrder);
router.post("/add-to-cart", UserAuth, handleAddToCart);
router.get("/get-cart/:userId", UserAuth, handleGetCartItems);
router.delete("/remove-from-cart", UserAuth, handleRemoveCart);
router.get("/products", handleGetAllProducts);
router.get("/products/:id", handleGetProductById);
router.get("/category/:category", handleGetProductsByCategory);
router.get("/featured", handleGetFeaturedProducts);
router.get("/my-orders", UserAuth, getMyOrders);
router.delete("/cart/:userId/clear", UserAuth, clearCart);

export default router;
