const express = require("express");
const router = express.Router();

const resultController = require("../controllers/result.controller");

const schoolAuth = require("../middlewares/auth.middleware");
const studentAuth = require("../middlewares/studentAuth.middleware");

// ADMIN
router.post("/", schoolAuth, resultController.createResult);
router.get("/class-dashboard", schoolAuth, resultController.getClassDashboardStats);
router.post("/bulk", schoolAuth, resultController.createBulkResults);

// STUDENT
router.get("/me", studentAuth, resultController.getMyResults);
router.get("/dashboard", studentAuth, resultController.getDashboard);
router.get("/exam/:exam_id", studentAuth, resultController.getExamResult);
router.get("/report-cards", studentAuth, resultController.getReportCards);

module.exports = router;