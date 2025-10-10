// routes/productRoutes.js
import express from "express";
import {
  listProducts,
  createProduct,
  editProduct,
  removeProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", listProducts);
router.post("/", createProduct);
router.post("/edit/:id", editProduct);
router.post("/delete/:id", removeProduct);

export default router;
