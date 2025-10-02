import express from "express";
const router = express.Router();
import ProductValidator from "../utills/ProductValidator.js";
import Validate from "../middleware/Validate.js";
import Upload from "../middleware/Upload.js";
import { AdminAuth } from "../middleware/AdminAuth.js";
import { UserAuth } from "../middleware/UserAuth.js";

import {
  handleAdminLogIn,
  handleAdminSignUp,
  handleCreateProduct,
  handleGetAllOrders,
  handleUpdateOrderStatus,
  handleUpdateProduct,
  getAdminMe,
  getAllProducts,
} from "../controllers/AdminController.js";

router.post("/signup", handleAdminSignUp);
router.post("/login", handleAdminLogIn);
router.get("/orders", UserAuth, AdminAuth, handleGetAllOrders);
router.patch("/orders/:orderId", UserAuth, AdminAuth, handleUpdateOrderStatus);
router.patch("/products/:id", UserAuth, AdminAuth, handleUpdateProduct);
router.get("/me", UserAuth, AdminAuth, getAdminMe);
router.get("/products", UserAuth, AdminAuth, getAllProducts);
router.post(
  "/create-product",
  UserAuth,
  AdminAuth,
  Upload.array("images", 5),
  ProductValidator,
  Validate,
  handleCreateProduct
);
// router.post("/logout", UserAuth, handleUserLogOut);

export default router;
