import User from "../models/User.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const MSG91_AUTHKEY = process.env.MSG91_AUTHKEY;
const MSG91_SENDER_ID = "SMARTHUB";
const otpStore = new Map();

// ------------------- SEND OTP -------------------
export const sendOTP = async (req, res) => {
  const { phone, name } = req.body;
  if (!phone || phone.length !== 10) {
    return res.status(400).json({ success: false, message: "Enter valid 10-digit number" });
  }

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ success: false, message: "Enter a valid name" });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  console.log(`[OTP Request] +91${phone} → ${otp}`);

  otpStore.set(phone, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000,
    name, // store name temporarily
  });

  // Optionally send SMS via MSG91
  try {
    if (!MSG91_AUTHKEY) throw new Error("MSG91_AUTHKEY missing in .env");
    await axios.get("https://api.msg91.com/api/v5/otp", {
      params: {
        authkey: MSG91_AUTHKEY,
        mobile: `91${phone}`,
        sender: MSG91_SENDER_ID,
        message: `Your SmartHub OTP is ${otp}. Valid for 5 minutes.`,
        otp,
        otp_length: 6,
        otp_expiry: 5,
      },
      timeout: 10000,
    });
  } catch (err) {
    console.log("[SMS ERROR]", err.message);
  }

  res.json({ success: true, message: "OTP sent" });
};

// ------------------- VERIFY OTP & LOGIN -------------------
export const verifyOTPAndLogin = async (req, res) => {
  const { phone, otp } = req.body;
  const stored = otpStore.get(phone);

  if (!stored || stored.otp !== otp || Date.now() > stored.expiresAt) {
    return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
  }

  try {
    let user = await User.findOne({ phone });
    if (!user) {
      user = await User.create({ phone, name: stored.name });
    }

    const token = jwt.sign(
      { id: user._id, phone: user.phone, isAdmin: user.isAdmin || false },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    otpStore.delete(phone);

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: { _id: user._id, name: user.name, phone: user.phone },
    });
  } catch (err) {
    console.error("[VERIFY ERROR]", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
