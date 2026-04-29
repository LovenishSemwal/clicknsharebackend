// const StudentLoginModel = require("../models/studentLogin.model");

// // STEP 1: Request OTP
// exports.requestOtp = async (req, res) => {
//   try {
//     const { stu_admission_no, stu_phone, otp } = req.body;

//     if (!stu_admission_no || !stu_phone || !otp) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const student =
//       await StudentLoginModel.findStudentByAdmissionAndPhone(
//         stu_admission_no,
//         stu_phone
//       );

//     if (!student) {
//       return res.status(404).json({ message: "Student not found" });
//     }

//     const expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

//     await StudentLoginModel.upsertOtp(
//       student.student_id,
//       stu_admission_no,
//       stu_phone,
//       otp,
//       expiry
//     );

//     res.json({
//       message: "OTP generated (manual mode)",
//       otp: otp, // for testing only
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // STEP 2: Verify OTP
// exports.verifyOtp = async (req, res) => {
//   try {
//     const { stu_admission_no, otp } = req.body;

//     if (!stu_admission_no || !otp) {
//       return res.status(400).json({ message: "Admission no and OTP required" });
//     }

//     const login = await StudentLoginModel.verifyOtp(
//       stu_admission_no,
//       otp
//     );

//     if (!login) {
//       return res.status(401).json({ message: "Invalid or expired OTP" });
//     }

//     await StudentLoginModel.markVerified(login.student_id);

//     res.json({
//       message: "Login successful",
//       student_id: login.student_id,
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };







// BEFORE LATEST API -----------------


// const StudentLoginModel = require("../models/studentLogin.model");

// // STEP 1: REQUEST OTP
// exports.requestOtp = async (req, res) => {
//   try {
//     const { school_id, stu_admission_no, stu_phone } = req.body;

//     if (!school_id || !stu_admission_no || !stu_phone) {
//       return res.status(400).json({
//         message: "school_id, admission number and phone are required",
//       });
//     }

//     const student =
//       await StudentLoginModel.findStudentBySchoolAdmission(
//         school_id,
//         stu_admission_no
//       );

//     if (!student) {
//       return res.status(404).json({ message: "Student not found" });
//     }

//     if (student.stu_phone !== stu_phone) {
//       return res.status(401).json({ message: "Invalid phone number" });
//     }

//     // TEMP OTP (later replace with random generator)
//     const otp = "123456";
//     const expiry = new Date(Date.now() + 5 * 60 * 1000);

//     await StudentLoginModel.upsertOtp(
//       student.student_id,
//       stu_admission_no,
//       stu_phone,
//       otp,
//       expiry
//     );

//     res.json({
//       message: "OTP generated (testing mode)",
//       otp: otp
//     });

//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // STEP 2: VERIFY OTP
// exports.verifyOtp = async (req, res) => {
//   try {
//     const { school_id, stu_admission_no, otp } = req.body;

//     if (!school_id || !stu_admission_no || !otp) {
//       return res.status(400).json({
//         message: "school_id, admission number and OTP are required",
//       });
//     }

//     const login = await StudentLoginModel.verifyOtp(
//       school_id,
//       stu_admission_no,
//       otp
//     );

//     if (!login) {
//       return res.status(401).json({ message: "Invalid or expired OTP" });
//     }

//     await StudentLoginModel.markVerified(login.student_id);

//     res.json({
//       message: "Login successful",
//       student_id: login.student_id,
//     });

//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };




// LATEST API ================

const StudentLoginModel = require("../models/studentLogin.model");
const jwt = require("jsonwebtoken");

// STEP 1: REQUEST OTP
exports.requestOtp = async (req, res) => {
  try {
    const { school_id, stu_admission_no, stu_phone } = req.body;

    if (!school_id || !stu_admission_no || !stu_phone) {
      return res.status(400).json({
        message: "school_id, admission number and phone are required",
      });
    }

    const student =
      await StudentLoginModel.findStudentBySchoolAdmission(
        school_id,
        stu_admission_no
      );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (student.stu_phone !== stu_phone) {
      return res.status(401).json({ message: "Invalid phone number" });
    }

    const otp = "123456";
    const expiry = new Date(Date.now() + 5 * 60 * 1000);

    await StudentLoginModel.upsertOtp(
      student.student_id,
      stu_admission_no,
      stu_phone,
      otp,
      expiry
    );

    res.json({
      message: "OTP generated (testing mode)",
      otp: otp,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// STEP 2: VERIFY OTP + TOKEN
exports.verifyOtp = async (req, res) => {
  try {
    const { school_id, stu_admission_no, otp } = req.body;

    if (!school_id || !stu_admission_no || !otp) {
      return res.status(400).json({
        message: "school_id, admission number and OTP are required",
      });
    }

    const login = await StudentLoginModel.verifyOtp(
      school_id,
      stu_admission_no,
      otp
    );

    if (!login) {
      return res.status(401).json({ message: "Invalid or expired OTP" });
    }

    await StudentLoginModel.markVerified(login.student_id);

    // ✅ JWT TOKEN GENERATE
    const token = jwt.sign(
      {
        student_id: login.student_id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};