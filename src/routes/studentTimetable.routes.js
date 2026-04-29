const express = require("express");
const router = express.Router();
const studentAuth = require("../middlewares/studentAuth.middleware");
const controller = require("../controllers/studentTimetable.controller");

router.get("/", studentAuth, controller.getMyTimetable);

module.exports = router;