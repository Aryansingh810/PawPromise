import express from "express";
import { sendOtp,verifyOtp,signup} from "../controller/authController.js";

const router = express.Router();
router.post("/send-otp",sendOtp);
router.post("/verify-otp",verifyOtp);
router.post("/signup", signup);


export default router;