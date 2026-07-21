const cookieParser = require("cookie-parser");
require("dotenv").config();
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const fs = require("fs"); // add this
const path = require("path");

dotenv.config();

const app = express();

const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const auth = require("./routes/auth");
const productroute = require("./routes/productroute");
const cartroute = require("./routes/cartroute");
const orderroute = require("./routes/orderroute");
const categoryroute = require("./routes/categoryroute");

// use routes
app.use("/api/auth", auth);
app.use("/api/products", productroute);
app.use("/api/cart", cartroute);
app.use("/api/orders", orderroute);
app.use("/api/categories", categoryroute);

// connect database

// test route
app.get("/", (req, res) => {
  res.send("Ecommerce API is running");
});

app.listen(4001, () => {
  console.log(`Server running on http://localhost:4001`);
});
