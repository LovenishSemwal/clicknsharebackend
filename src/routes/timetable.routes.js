const express = require("express");
const router = express.Router();
const timetableController = require("../controllers/timetable.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/", authMiddleware, timetableController.createTimetable);
router.get("/:class_id/:section_id", authMiddleware, timetableController.getTimetable);
router.post("/delete/:id", authMiddleware, timetableController.deleteTimetable);

module.exports = router;