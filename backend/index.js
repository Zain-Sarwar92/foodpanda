import express from "express";
import dotenv from "dotenv";
dotenv.config();
import UserRoutes from "./routes/UserRoutes.js";
import AdminRoutes from "./routes/AdminRoutes.js";
import connectDb from "./config/connectDb.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // your React frontend URL
    credentials: true, // allow cookies/auth headers
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use("/user", UserRoutes);
app.use("/admin", AdminRoutes);

const port = process.env.PORT || 3000;

connectDb();
app.listen(port, (req, res) => {
  console.log(`App is running at ${port}`);
});
