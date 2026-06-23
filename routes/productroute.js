const express = require("express");

const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const adminmiddleware = require("../middleware/adminmiddleware");
const upload = require("../middleware/upload");

const {
  addProducts,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  getProductsGroup,
} = require("../controllers/productController");

// public
router.get("/getproducts", getProducts);
router.get("/product-category", getProductsGroup);
router.get("/:id", getSingleProduct);

// Protected
router.post("/addProducts", authmiddleware, adminmiddleware, addProducts);

router.patch("/:id", authmiddleware, adminmiddleware, updateProduct);

router.delete("/:id", authmiddleware, adminmiddleware, deleteProduct);

// router.post( "/addProducts",authmiddleware, adminmiddleware,upload.array("images",20), (req, res) => {
//     console.log("Body:", req.body);
//     console.log("Files:", req.files);
//     res.json({ body: req.body, files: req.files });
//   });

module.exports = router;
