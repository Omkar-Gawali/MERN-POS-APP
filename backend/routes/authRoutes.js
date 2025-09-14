import express from "express";
import {
  getAllUserBills,
  getSingleUserDataController,
  loginController,
  registerController,
} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddlewares.js";

const router = express.Router();

//REGISTER USER - POST
router.post("/register", registerController);

//LOGIN USER - POST
router.post("/login", loginController);

router.get("/verify-user", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});

router.get("/verify-admin", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true });
});

router.get("/get-user/:userId", getSingleUserDataController);

router.get("/get-all-bills", requireSignIn, isAdmin, getAllUserBills);

export default router;
