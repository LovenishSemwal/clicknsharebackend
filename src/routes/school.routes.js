const express = require("express");
const router = express.Router();
const schoolController = require("../controllers/school.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// CREATE SCHOOL
router.post("/", schoolController.createSchool);

// LOGIN
router.post("/login", schoolController.loginSchool);

router.get("/school-details", authMiddleware, schoolController.getMySchoolDetails);

// GET ALL SCHOOLS
router.get("/", schoolController.getAllSchools);

// GET SCHOOL BY ID
router.get("/:id", schoolController.getSchoolById);


// UPDATE SCHOOL (POST instead of PUT)
router.post("/update/:id", schoolController.updateSchool);

// DELETE SCHOOL (POST instead of DELETE)
router.post("/delete/:id", schoolController.deleteSchool);



module.exports = router;
