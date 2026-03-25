const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["CITIZEN", "OFFICER", "ADMIN"],
      default: "CITIZEN"
    },

    department: {
      type: String,
      enum: ["GARBAGE", "WATER", "ROAD"],
      default: null
    },

    ward: {
      type: String
    },

    // 🔐 OTP SYSTEM
    otp: String,
    otpExpires: Date,
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
