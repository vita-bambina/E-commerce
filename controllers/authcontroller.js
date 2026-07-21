const prisma = require("../prismaClient");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  console.log("---REQ BODY:----", req.body);

  const { first_name, last_name, email, password, username, tel, role } =
    req.body;
  try {
    // check user
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });

    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    await prisma.user.create({
      data: {
        first_name: first_name,
        last_name: last_name,
        email: email,
        password: hashedPassword,
        user_name: username,
        tel: tel,
        role: role || "user",
      },
    });

    console.log("REQ BODY:", req.body);

    return res.json({ msg: "Account created successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // find user
    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // create token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      msg: "Login successful",
      user: {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get all users

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });

    return res.json(users);
  } catch (err) {
    console.log("GET USERS ERROR:", err); // IMPORTANT DEBUG LINE
    return res.status(500).json({ error: err.message });
  }
  console.log("USER:", req.user);
};

// User profile

const getUserProfile = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },

      include: {
        orders: {
          orderBy: {
            created_at: "desc",
          },
          take: 5,
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    const totalSpent = user.orders.reduce(
      (total, order) => total + order.total,
      0,
    );

    return res.json({
      id: user.id,

      customerName: `${user.first_name} ${user.last_name}`,

      email: user.email,

      joined: user.created_at,

      signInWith: "Email + Password",

      totalOrders: user.orders.length,

      totalSpent: totalSpent,

      recentOrders: user.orders,
    });
  } catch (err) {
    console.log("GET USER PROFILE ERROR:", err);

    return res.status(500).json({
      error: err.message,
    });
  }
};

// get me like send the cookie of that user info

const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user.id,
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    return res.json({
      user,
    });
  } catch (err) {
    console.log("GET ME ERROR:", err);

    return res.status(500).json({
      error: err.message,
    });
  }
};

// logout function
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  res.json({
    msg: "Logged out successfully",
  });
};

module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  getUserProfile,
  getMe,logout
};
