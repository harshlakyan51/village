const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {

    // Get authorization header
    const authHeader =
      req.headers.authorization;

    // Check token exists
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    // Expected format:
    // Bearer token
    const token =
      authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Attach member data
    req.member = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });

  }
};