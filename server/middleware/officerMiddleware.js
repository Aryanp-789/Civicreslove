const isOfficer = (req, res, next) => {
  if (req.user.role !== "OFFICER") {
    return res.status(403).json({
      message: "Officer access only"
    });
  }
  next();
};

module.exports = { isOfficer };
