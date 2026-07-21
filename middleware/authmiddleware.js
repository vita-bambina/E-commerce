const jwt = require("jsonwebtoken");

const authmiddleware = (req, res, next) => {
  //   const authHeader = req.headers.authorization;
  const token = req.cookies.token;
  console.log("Cookies:", req.cookies);

  // const token = req.cookies.token;

  // console.log("Token:", token);

  if (!token) {
    return res.status(401).json({
      message: "No token provided",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
};

module.exports = authmiddleware;
