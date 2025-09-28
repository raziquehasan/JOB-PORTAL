import jwt from "jsonwebtoken";

const isAuthenticated = (req, res, next) => {
  try {
    // 1️⃣ Check cookie first
    let token = req.cookies?.token;

    // 2️⃣ If not in cookies, check Authorization header
    if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }

    // 3️⃣ Verify token
    const decode = jwt.verify(token, process.env.SECRET_KEY);
    if (!decode) {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }

    req.id = decode.userId; // 👈 this is what updateProfile uses
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Authentication error", success: false });
  }
};

export default isAuthenticated;
