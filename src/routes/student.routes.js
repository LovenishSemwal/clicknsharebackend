// const express = require("express");
// const router = express.Router();
// const studentController = require("../controllers/student.controller");
// const { getStudentProfile } = require("../controllers/studentProfile.controller");

// // CREATE
// router.post("/", studentController.createStudent);

// // READ ALL
// router.get("/", studentController.getAllStudents);

// // READ BY student_id
// // router.get("/:student_id", studentController.getStudentById);

// // UPDATE BY student_id
// router.put("/:student_id", studentController.updateStudent);

// // DELETE BY student_id
// router.delete("/:student_id", studentController.deleteStudent);

// // READ BY student_id — profile data with school + face image
// router.get("/:student_id", getStudentProfile);

// module.exports = router;



const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");

const schoolAuth = require("../middlewares/auth.middleware");
const studentAuth = require("../middlewares/studentAuth.middleware");

// ADMIN (School)
router.post("/", schoolAuth, studentController.createStudent);
router.get("/", schoolAuth, studentController.getAllStudents);
router.post("/update/:student_id", schoolAuth, studentController.updateStudent);
router.post("/delete/:student_id", schoolAuth, studentController.deleteStudent);

// STUDENT APP
router.get("/me/profile", studentAuth, studentController.getMyProfile);

module.exports = router;