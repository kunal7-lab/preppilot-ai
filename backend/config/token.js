import jwt from "jsonwebtoken";

const gentoken = async (userID) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in .env");
  }
  const token = jwt.sign({ userID }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return token;
};

export default gentoken;

