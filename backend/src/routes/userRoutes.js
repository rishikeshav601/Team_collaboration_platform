import express from "express";
import {
  signup,
  login,
  logout,
  changePassword
} from "../controllers/userController.js";
import protect from "../middleware/middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.put("/change-password", protect, changePassword);

export default router;
