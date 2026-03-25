const mongoose = require("mongoose");

const issueLogSchema = new mongoose.Schema(
  {
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true
    },
    status: {
      type: String,
      required: true
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    note: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("IssueLog", issueLogSchema);
