import mongoose from "mongoose";
import Product from "../models/products.js";
import products from "./data.js";

const seedProducts = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/shopies");

    await Product.deleteMany();

    console.log("Products deleted");

    await Product.insertMany(products);
    console.log("Products inserted");
    process.exit();
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit();
  }
};

seedProducts();
