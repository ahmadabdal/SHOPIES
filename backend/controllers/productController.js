import catchingAsyncerror from "../middleware/catchingAsyncerror.js";
import Product from "../models/products.js";
import APIfilter from "../utils/apiFilters.js";
import ErrorHandler from "../utils/errorHandler.js";

// Get all products -- Public api/v1/products
export const getAllProducts = catchingAsyncerror(async (req, res) => {
  let responsePerPage = 4;
  const apiFilter = new APIfilter(Product.find(), req.query).search().filters();
  
  let products = await apiFilter.query;
  let filteredProductsCount = products.length;

  apiFilter.pagination(responsePerPage);
  products = await apiFilter.query.clone();

  res.status(200).json({ responsePerPage, filteredProductsCount, products });
});

// Create new product -- Admin api/v1/admin/product
export const createProduct = catchingAsyncerror(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
});

//  Get single product -- Public api/v1/product/:id

export const getSingleProduct = catchingAsyncerror(async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return next(new ErrorHandler("Product not found", 404));
    }

    res.status(200).json({ product });
  } catch (error) {
    // ✅ Forward to error middleware instead of res.json
    next(error);
  }
});

// Update product -- Admin api/v1/product/:id

// Update product -- Admin api/v1/product/:id
export const updateProduct = catchingAsyncerror(async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export const deleteProduct = catchingAsyncerror(async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
