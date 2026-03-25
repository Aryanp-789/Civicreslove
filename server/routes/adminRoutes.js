const express = require("express");
const { getDashboardStats } = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

const router = express.Router();

// ADMIN DASHBOARD
router.get("/dashboard", protect, isAdmin, getDashboardStats);

module.exports = router;
