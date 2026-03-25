const Issue = require("../models/Issue");
const IssueLog = require("../models/IssueLog");


const createIssue = async (req, res) => {
  const issue = await Issue.create({
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    priority: req.body.priority,
    createdBy: req.user.id,
    status: "OPEN"
  });
  res.status(201).json(issue);
};


const getMyIssues = async (req, res) => {
  let filter = { createdBy: req.user.id };

  if (req.user.role === "OFFICER") {
    filter = { assignedTo: req.user.id };
  }

  const issues = await Issue.find(filter);
  res.json(issues);
};


const getAllIssues = async (req, res) => {
  const issues = await Issue.find()
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email");
  res.json(issues);
};


const assignOfficer = async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ message: "Issue not found" });

  issue.assignedTo = req.body.officerId;
  issue.status = "ASSIGNED";
  await issue.save();

  res.json({ message: "Officer assigned successfully", issue });
};


const updateIssueStatus = async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ message: "Issue not found" });

  if (issue.assignedTo.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not assigned to you" });
  }

  issue.status = req.body.status;
  await issue.save();

  await IssueLog.create({
    issueId: issue._id,
    status: req.body.status,
    updatedBy: req.user.id,
    note: req.body.note
  });

  res.json({ message: "Issue status updated", issue });
};

module.exports = {
  createIssue,
  getMyIssues,
  getAllIssues,
  assignOfficer,
  updateIssueStatus
};
