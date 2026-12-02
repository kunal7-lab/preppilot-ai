import jwt from "jsonwebtoken";

const gentoken = async (userID) => {
  try {
    const token = jwt.sign({ userID }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return token;
  } catch (error) {
    console.log(error);
  }
};

export default gentoken;
