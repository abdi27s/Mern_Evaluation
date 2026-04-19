import express from "express";
import {
    getProfile,
    login,
    logout,
    register,
} from "../controllers/auth/authController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.post("/logout", logout);
router.get("/profile", protect, getProfile);

export default router;
