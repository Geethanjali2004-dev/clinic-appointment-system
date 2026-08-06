import express from "express";
import {
  registerUser,
  loginUser,
  getProfile
} from "../controllers/userController.js";

const router = express.Router();

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Profile
router.get("/profile", getProfile);

export default router;