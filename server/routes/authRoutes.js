const express = require("express");
const {
  registerUser,
  verifyOtp,
  resendOtp,
  loginUser,
  createOfficer,
  getOfficers
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

const router = express.Router();

// PUBLIC
router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", loginUser);

// ADMIN
router.post("/officer", protect, isAdmin, createOfficer);
router.get("/officers", protect, isAdmin, getOfficers);

module.exports = router;
