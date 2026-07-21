const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const adminmiddleware = require("../middleware/adminmiddleware");

const {
  registerUser,
  loginUser,
  getAllUsers,
  getUserProfile,
  getMe,
  logout,
} = require("../controllers/authcontroller");

// Register user
router.post("/register", registerUser);
console.log(".....register started....");

// Login user
router.post("/login", loginUser);
//
router.get("/me", authmiddleware, getMe);
router.post("/logout", logout);

//  protected Get all users

router.get("/users", authmiddleware, adminmiddleware, getAllUsers);
router.get("/singleuser/:id", authmiddleware, adminmiddleware, getUserProfile);

module.exports = router;
