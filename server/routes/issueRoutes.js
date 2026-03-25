const express = require("express");
const {
  createIssue,
  getMyIssues,
  getAllIssues,
  assignOfficer,
  updateIssueStatus
} = require("../controllers/issueController");

const protect = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");
const { isOfficer } = require("../middleware/officerMiddleware");

const router = express.Router();

// Citizen
router.post("/", protect, createIssue);
router.get("/my", protect, getMyIssues);

// Admin 
router.get("/", protect, isAdmin, getAllIssues);
router.put("/:id/assign", protect, isAdmin, assignOfficer);

// Officer
router.put("/:id/status", protect, isOfficer, updateIssueStatus);

module.exports = router;
