const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addToCart,
  getCart,
  deleteCart,
  updateCartQuantity,
} = require("../controllers/cartController");

router.post("/add", authMiddleware, addToCart);

router.get("/getitems", authMiddleware, getCart);
router.delete("/:id", authMiddleware, deleteCart);
router.put("/:id", authMiddleware, updateCartQuantity);

module.exports = router;
