import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./configs/db.js";
import authRouter from "./routes/authRoute.js";

dotenv.config();
connectDB();
const port = process.env.PORT;

const app = express();

//middlewares
app.use(express.json());
app.use(cookieParser());

//routes
app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log(`Server started on ${port}`);
});
