import express from "express";
import { addProduct, deleteProduct, getAllProducts, getSingleProduct } from "../controllers/productController.js";

const router = express.Router();
router.post("/addProduct", addProduct);
router.get('/getProducts',getAllProducts);
router.get("/getProduct/:id", getSingleProduct);
router.delete('/deleteProduct/:id',deleteProduct)

export default router;
