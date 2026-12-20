import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Server configuration error: JWT_SECRET missing" });
    }

    const verifytoken = jwt.verify(token, process.env.JWT_SECRET);
    if (!verifytoken?.userID) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }

    req.userId = verifytoken.userID;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
    }
    return res.status(500).json({ message: `isAuth error: ${error.message}` });
  }
};

export default isAuth;
