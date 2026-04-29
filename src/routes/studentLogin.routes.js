const express = require("express");
const router = express.Router();
const loginController = require("../controllers/studentLogin.controller");

// Request OTP
router.post("/request-otp", loginController.requestOtp);

// Verify OTP
router.post("/verify-otp", loginController.verifyOtp);

module.exports = router;
