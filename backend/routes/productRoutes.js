import express from "express";
import {
  addProductController,
  deleteProductController,
  getAllProductsController,
  getProductPhotoController,
  getSingleProductController,
  updateProductController,
} from "../controllers/productController.js";
import formidable from "express-formidable";
const router = express.Router();

router.post("/add-product", formidable(), addProductController);
router.put("/update-product/:id", formidable(), updateProductController);
router.get("/get-all-products", getAllProductsController);
router.delete("/delete-product/:id", deleteProductController);
router.get("/get-single-product/:id", getSingleProductController);
router.get("/get-product-photo/:id", getProductPhotoController);

export default router;
