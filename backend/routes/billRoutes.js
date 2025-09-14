import express from "express";
import {
  generateBillController,
  getSingleBillController,
  getSingleUserBillController,
} from "../controllers/billController.js";

const router = express.Router();

//POST Generate Bill
router.post("/generate-bill", generateBillController);
router.get("/get-bill/:userId", getSingleUserBillController);
//Single Bill || GET
router.get("/get-single-bill/:orderId", getSingleBillController);

export default router;
