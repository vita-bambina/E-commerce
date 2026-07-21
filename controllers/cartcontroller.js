const prisma = require("../prismaClient");
// ADD TO CART
const addToCart = async (req, res) => {
  const { product_id, quantity } = req.body;
  const user_id = req.user.id;

  try {
    const existingCart = await prisma.cart.findFirst({
      where: {
        user_id,
        product_id,
      },
    });

    let cartItem;

    if (existingCart) {
      cartItem = await prisma.cart.update({
        where: {
          id: existingCart.id,
        },
        data: {
          quantity: existingCart.quantity + quantity,
        },
      });
    } else {
      cartItem = await prisma.cart.create({
        data: {
          user_id,
          product_id,
          quantity,
        },
      });
    }

    res.json({
      msg: "Added to cart",
      cartItem,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// GET CART
const getCart = async (req, res) => {
  const user_id = req.user.id;

  try {
    const cart = await prisma.cart.findMany({
      where: {
        user_id,
      },
      include: {
        product: true,
      },
    });

    res.json(cart);
  } catch (err) {
    console.log("GET CART ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};
// delete cart
const deleteCart = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("DELETE CART ID:", id);

    const deleted = await prisma.cart.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      message: "deleted",
      deleted,
    });
  } catch (error) {
    console.log("DELETE ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
const updateCartQuantity = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const cart = await prisma.cart.update({
      where: {
        id: Number(id),
      },

      data: {
        quantity: Number(quantity),
      },
    });

    res.json(cart);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
module.exports = { addToCart, getCart, deleteCart, updateCartQuantity };
