import { verify } from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
        let { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }
     
      const verifytoken = jwt.verify(token, process.env.JWT_SECRET);

        if (!verifytoken) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }
     req.userId = verifytoken.userID;

     next();

  } catch (error) {
    return res.status(500).json({ message: 'isAuth error: ${error}' });
  }
};

export default isAuth;