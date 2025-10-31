import { deleteUser, updateUserDetail } from "@/controllers/user.js";
import { verifyAuth } from "@/middlewares/verifyAuth.js";
import { Router } from "express";

const userRoutes = Router();

userRoutes.use(verifyAuth);
// before proceeding we will first verify the user

userRoutes.put("/update", updateUserDetail);
userRoutes.delete("/remove", deleteUser);

export { userRoutes };
