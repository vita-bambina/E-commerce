const express = require("express");
const router = express.Router();

console.log("CATEGORY ROUTE LOADED");

const authmiddleware = require("../middleware/authmiddleware");
const adminmiddleware = require("../middleware/adminmiddleware");

const { createCategory,getCategories } = require("../controllers/categoryController.js");

router.post("/create", authmiddleware, adminmiddleware, createCategory);
router.get("/all-categories", getCategories)

module.exports = router;
