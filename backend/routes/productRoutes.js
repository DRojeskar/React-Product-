
const express = require("express");
const { requireSignIn, isAdmin } = require("../middleware/auth");
const upload = require("../utils/upload");
const {
  createProduct,
  
  
  updateProduct,deleteProduct,
  getProducts, getSingleProduct
} = require("../controllers/productController")

const router = express.Router();

router.post("/products", requireSignIn, isAdmin, upload.single("image"), createProduct);



router.put("/products/:productId", requireSignIn, isAdmin, upload.single("image"), updateProduct);
router.delete("/products/:pid", requireSignIn, isAdmin, deleteProduct);



router.get("/products", getProducts); 
router.get("/products/:pid", getSingleProduct);

module.exports = router;
