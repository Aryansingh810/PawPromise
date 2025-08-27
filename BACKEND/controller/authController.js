import User from "../models/usermodel.js";
import twilio from "twilio";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();


const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, mobile: user.mobile },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};


export const signup = async (req, res) => {
  try {
    let { name, email, mobile } = req.body;
    if (!name || !email || !mobile) {
      return res.status(400).json({ message: "All fields are required" });
    }

    mobile = mobile.replace(/\D/g, "").slice(-10);

    const existing = await User.findOne({ mobile });
    if (existing) {
      return res
        .status(400)
        .json({ message: "User already exists, please login" });
    }

    const newUser = await User.create({ name, email, mobile });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: err.message });
  }
};


export const sendOtp = async (req, res) => {
  try {
    let { mobile } = req.body;
    mobile = mobile.replace(/\D/g, "").slice(-10);

    if (!/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({ message: "Invalid mobile number" });
    }

    const user = await User.findOne({ mobile });
    if (!user) {
      return res.json({
        exists: false,
        message: "User not registered, please signup",
      });
    }

    await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID)
      .verifications.create({ to: `+91${mobile}`, channel: "sms" });

    return res.json({
      success: true,
      exists: true,
      message: "OTP sent successfully",
    });
  } catch (err) {
    console.error("Send OTP error:", err);
    return res.status(500).json({ message: err.message });
  }
};


export const verifyOtp = async (req, res) => {
  try {
    let { mobile, otp } = req.body;
    mobile = mobile.replace(/\D/g, "").slice(-10);

    const verificationCheck = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID)
      .verificationChecks.create({ to: `+91${mobile}`, code: otp });

    if (verificationCheck.status === "approved") {
      const user = await User.findOne({ mobile });

      const token = generateToken(user);

      return res.json({
        success: true,
        message: "OTP verified, login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
        },
      });
    } else {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
  } catch (err) {
    console.error("Verify OTP error:", err);
    return res.status(500).json({ message: err.message });
  }
};
