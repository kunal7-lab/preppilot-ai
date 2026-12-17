import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { getcurrentUser } from "../controllers/user.controller.js";

const userRoutes = express.Router();

userRoutes.get("/current-user",isAuth,getcurrentUser);


export default userRoutes;