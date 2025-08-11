import express from "express";
import { registerUser, loginUser, getUsers, logoutUser, getMe } from "../controllers/users.controller.js";
import { verifyToken } from "../middlewares/auth.js";
import { isAdmin } from "../middlewares/is-admin.js";
import { updateUser } from "../controllers/users.controller.js";
const router = express.Router();


// register user
router.post("/register", registerUser);

// login user
router.post("/login", loginUser);

router.post("/logout", logoutUser);

router.get("/me", verifyToken, isAdmin, getMe);

router.get("/users", verifyToken,isAdmin, getUsers);

router.put("/users/:userId", updateUser);

export default router;