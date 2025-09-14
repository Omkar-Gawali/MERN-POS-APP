import express from "express";
import colors from "colors";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";
import dbConnect from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import billRoutes from "./routes/billRoutes.js";

//Config
dotenv.config();

//REST OBJECT
const app = express();

//Middlewares
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

//REST API
app.get("/", (req, res) => {
  res.status(200).send("POS-2024 Developed By Omkar Private Limited");
});

//Routes
app.use("/api/v1/product", productRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/bills", billRoutes);

//PORT
const PORT = process.env.PORT;
//LISTEN
app.listen(PORT, () => {
  console.log(`POS-2024 Application Running On Port ${PORT}`.bgYellow);
});

dbConnect();
