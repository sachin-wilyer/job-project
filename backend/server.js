import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDb from "./config/db.js";
import router from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import cors from 'cors'

const app = express();
const port = process.env.PORT || 5000; // fallback in case PORT is not set

connectDb();
app.use(cookieParser())
app.use(express.json());
app.use(cors())
app.use(cors({
    Credentials: true,
}))

app.use("/api", router);

app.listen(port, (err) => {
  if (err) {
    console.error("Failed to start server:", err);
  } else {
    console.log(`Server is running on http://localhost:${port}`);
  }
});
