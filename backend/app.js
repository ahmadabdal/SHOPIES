import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/dbconnect.js";
import productRoutes from './routes/products.js';
import errorMiddleware from "./middleware/error.js";
const app = express();

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log(`Shutting down the server due to Uncaught Exception`);
  process.exit(1);
});

dotenv.config({path:"./backend/config/config.env"});
connectDB();

app.use(express.json()); // to accept json data in body




// Importing routes

app.use('/api/v1',productRoutes);
// Middleware for Errors

app.use(errorMiddleware);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT} in ${process.env.NODE_ENV} mode.`);
})