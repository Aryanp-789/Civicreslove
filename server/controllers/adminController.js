const Issue = require("../models/Issue");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const totalIssues = await Issue.countDocuments();

    const openIssues = await Issue.countDocuments({ status: "OPEN" });
    const assignedIssues = await Issue.countDocuments({ status: "ASSIGNED" });
    const inProgressIssues = await Issue.countDocuments({ status: "IN_PROGRESS" });
    const resolvedIssues = await Issue.countDocuments({ status: "RESOLVED" });

    const totalOfficers = await User.countDocuments({ role: "OFFICER" });
    const totalCitizens = await User.countDocuments({ role: "CITIZEN" });

    res.json({
      totalIssues,
      openIssues,
      assignedIssues,
      inProgressIssues,
      resolvedIssues,
      totalOfficers,
      totalCitizens
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
};

module.exports = { getDashboardStats };
