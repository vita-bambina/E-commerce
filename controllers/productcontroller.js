const prisma = require("../prismaClient");

// CREATE PRODUCT
const addProducts = async (req, res) => {
  const user_id = req.user.id;
  try {
    console.log(req.body);

    const {
      products,
      title,
      description,
      price,
      image,
      categoryId,
      color,
      quantity,
      size,
    } = req.body;

    // BULK — if products array is provided
    if (products) {
      const created = await Promise.all(
        products.map((product) =>
          prisma.product.create({
            data: {
              title: product.title,
              description: product.description,
              price: parseFloat(product.price),
              image: product.image, // URL string
              user_id,
              categoryId: Number(product.categoryId),
              color: product.color,
              size: product.size,
              quantity: product.quantity,
            },
          }),
        ),
      );

      return res.json({
        msg: `${created.length} products created`,
        products: created,
      });
    }

    // SINGLE
    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        image, // URL string
        user_id,
        categoryId: Number(categoryId),
        size,
        quantity,
        color,
      },
    });

    return res.json({ msg: "Product created", product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const { categoryId, limit } = req.query;

    const products = await prisma.product.findMany({
      where: categoryId ? { categoryId: Number(categoryId) } : {},
      take: limit ? parseInt(limit) : undefined,
      include: {
        category: {
          include: {
            parent: {
              include: {
                parent: true,
              },
            },
          },
        },
      },
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET PRODUCTS BY CAT GROUP
const getProductsGroup = async (req, res) => {
  try {
    // console.log("reaching here.......1");

    const productsEco = await prisma.product.findMany({
      where: {
        category: "eco_home_decor",
      },
      take: 4,
    });

    // console.log("reaching here.......2");

    const productsRaffBag = await prisma.product.findMany({
      where: {
        category: "raffia_bags",
      },
      take: 4,
    });

    // console.log("reaching here.......3");

    const productRaffEarrring = await prisma.product.findMany({
      where: {
        category: "raffia_earrings",
      },
      take: 4,
    });

    const adirePrints = await prisma.product.findMany({
      where: {
        category: "adire_prints",
      },
      take: 4,
    });
    const raffiaProducts = await prisma.product.findMany({
      where: {
        category: "raffia_products",
      },
      take: 4,
    });

    const productCatGroup = [
      {
        sectionTitle: "Eco Home Decor",
        link: "",
        products: productsEco,
      },
      {
        sectionTitle: "Raffia Bags",
        link: "",
        products: productsRaffBag,
      },
      {
        sectionTitle: "Raffia Earrings",
        link: "",
        products: productRaffEarrring,
      },
      {
        sectionTitle: "Adire Prints",
        link: "",
        products: adirePrints,
      },
      {
        sectionTitle: "Raffia Products",
        link: "",
        products: raffiaProducts,
      },
    ];

    res.json(productCatGroup);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET SINGLE PRODUCT
const getSingleProduct = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    console.log("raw id:", req.params.id);
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Update products
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProduct = await prisma.product.update({
      where: {
        id: Number(id),
      },
      data: req.body, // send only fields you want to update
    });

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// delete products
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.product.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addProducts,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  getProductsGroup,
};
