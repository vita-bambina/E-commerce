const prisma = require("../prismaClient");

// const prisma = new PrismaClient();

const createCategory = async (req, res) => {
  try {
    const { name, parentId } = req.body;

    const category = await prisma.category.create({
      data: {
        name,
        parentId: parentId || null,
      },
    });

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    });

    res.json(categories);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = { createCategory,getCategories};
