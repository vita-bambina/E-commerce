const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {checkout,getOrders,getMyOrders} = require("../controllers/orderController");


router.post("/checkout",authMiddleware,checkout);
router.get("/get-orders",authMiddleware,getOrders);

router.get("/myorders", authMiddleware, getMyOrders);

module.exports = router;