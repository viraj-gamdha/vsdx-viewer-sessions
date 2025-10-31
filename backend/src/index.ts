import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "@/db/init.js";
import { authRoutes } from "./routes/auth.js";
import { userRoutes } from "./routes/user.js";

dotenv.config({
  path: "./.env",
});

const app = express();

// DB connection
connectDB(process.env.DB_URI as string);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
//
app.use(cors({ origin: process.env.ALLOWED_ORIGIN, credentials: true }));

// Routes
app.get("/", (req, res, next) => {
  res.status(200).send("Hi from express.js");
});

app.use("/auth", authRoutes);
app.use("/user", userRoutes);
// app.use("/vsdx", authRoutes)

// Listen the server
app.listen(process.env.PORT || 5000, () =>
  console.log(`Server is running on port ${process.env.PORT}`)
);
