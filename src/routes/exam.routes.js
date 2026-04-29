const express = require("express");
const router = express.Router();
const examController = require("../controllers/exam.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// CREATE
router.post("/create", authMiddleware, examController.createExam);

// GET ALL
router.get("/", authMiddleware, examController.getExams);

// GET DETAILS (schedule + targets)
router.get("/:id", authMiddleware, examController.getExamDetails);


// UPDATE
router.post("/update/:id", authMiddleware, examController.updateExam);

// DELETE
router.post("/delete/:id", authMiddleware, examController.deleteExam);

router.get("/schedule/:exam_id", authMiddleware, examController.getExamSchedule);

module.exports = router;
