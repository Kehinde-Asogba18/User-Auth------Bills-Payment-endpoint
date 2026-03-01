require("dotenv").config();

const jwt = require("jsonwebtoken");

const Authorization = (req, res, next) => {
  const token = req.header("Authorization").split(" ")[1];
  // if (!req.header("Authorization")) throw new Error("No token sent");
  
  try {
    if (!token) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized access!!!!",
      });
    }
    jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          status: false,
          message: "Invalid token",
        });
      }
      (req.id = decoded.customer_id), (req.email = decoded.email);

      next();
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message || "Database query error",
    });
  }
};
module.exports = { Authorization };