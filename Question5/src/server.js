import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./configs/db.js";
import userRouter from "./routes/userRoute.js";

dotenv.config();
connectDB();
const port = process.env.PORT;

const app = express();

//middlewares
app.use(express.json());

//routes
app.use("/api/user", userRouter);

app.listen(port, () => {
  console.log(`Server started on ${port}`);
});
