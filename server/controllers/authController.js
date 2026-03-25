const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

/* ================= REGISTER ================= */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    await User.create({
      name,
      email,
      password: hashedPassword,
      otp: hashedOtp,
      otpExpires: Date.now() + 5 * 60 * 1000,
      isVerified: false
    });

    await sendEmail(
      email,
      "CivicResolve Email Verification",
      `<h3>Your OTP is</h3>
       <h1>${otp}</h1>
       <p>Valid for 5 minutes</p>`
    );

    res.status(201).json({ message: "OTP sent to email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
};

/* ================= VERIFY OTP ================= */
const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "Already verified" });
    }

    if (!user.otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    if (hashedOtp !== user.otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;

    await user.save();

    res.json({ message: "Email verified successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP verification failed" });
  }
};

/* ================= RESEND OTP ================= */
const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "User already verified" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    user.otp = hashedOtp;
    user.otpExpires = Date.now() + 5 * 60 * 1000;
    await user.save();

    await sendEmail(
      email,
      "CivicResolve OTP Resend",
      `<h3>Your new OTP is</h3>
       <h1>${otp}</h1>
       <p>Valid for 5 minutes</p>`
    );

    res.json({ message: "New OTP sent to email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to resend OTP" });
  }
};

/* ================= LOGIN ================= */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ STRICT & FINAL CHECK
    if (user.isVerified !== true) {
      return res.status(403).json({ message: "Verify email first" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
};

/* ================= OFFICER ================= */
const createOfficer = async (req, res) => {
  try {
    const { name, email, department, ward } = req.body;

    const password = Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(password, 10);

    const officer = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "OFFICER",
      department,
      ward,
      isVerified: true
    });

    await sendEmail(
      email,
      "Officer Account Created",
      `<p>Email: ${email}</p>
       <p>Password: ${password}</p>`
    );

    res.status(201).json({
      message: "Officer created",
      officerId: officer._id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create officer" });
  }
};

/* ================= GET OFFICERS ================= */
const getOfficers = async (req, res) => {
  const officers = await User.find({ role: "OFFICER" }).select(
    "name email department ward"
  );
  res.json(officers);
};

module.exports = {
  registerUser,
  verifyOtp,
  resendOtp,
  loginUser,
  createOfficer,
  getOfficers
};
