import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getSingleProduct, updateProduct } from '../controllers/productController.js';   

const router = express.Router();

router.route('/products').get(getAllProducts);
router.route('/admin/product/new').post(createProduct);
router.route('/products/:id').get(getSingleProduct); 
router.route('/products/:id').put(updateProduct);
router.route('/products/:id').delete(deleteProduct);

export default router;