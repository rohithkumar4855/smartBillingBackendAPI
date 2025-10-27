import express from "express";
import { createProduct ,getProducts, getProductDetails,updateProduct,deleteProduct, updateStock,generateInvoice} from "../controllers/productController.js";

const router = express.Router();

// POST /api/products
router.post("/", createProduct);

// GET /api/products/:storeId
router.get("/:storeId", getProducts);
router.get("/details/:productId", getProductDetails);
router.put("/:productId", updateProduct);
router.delete("/:productId", deleteProduct); 
router.patch("/stock/:productId",updateStock)


export default router;
