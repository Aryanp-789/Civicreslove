const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.get("/create-user", async (req, res) => {
  try {
    const user = await User.create({
      name: "Test Citizen",
      email: "testcitizen@gmail.com",
      password: "123456"
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
