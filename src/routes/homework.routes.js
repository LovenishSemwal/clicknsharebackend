const express = require("express");
const router = express.Router();

const controller = require("../controllers/homework.controller");

const schoolAuth = require("../middlewares/auth.middleware");
const studentAuth = require("../middlewares/studentAuth.middleware");
const homeworkUpload = require("../middlewares/homeworkUpload.middleware");


//  ADMIN
router.post(
  "/create",
  schoolAuth,
  homeworkUpload.single("file"), 
  controller.createHomework
);
router.get("/list", schoolAuth, controller.getHomeworkByClass);
router.get("/submissions/:homework_id", schoolAuth, controller.getSubmissions);

//  STUDENT
router.get("/my", studentAuth, controller.getMyHomework);
router.post("/submit", studentAuth, controller.submitHomework);

module.exports = router;