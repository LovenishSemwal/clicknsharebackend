const express = require("express");
const router = express.Router();
const subjectController = require("../controllers/subjects.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// ALL PROTECTED 

// CREATE
router.post("/", authMiddleware, subjectController.createSubject);

// GET ALL
router.get("/", authMiddleware, subjectController.getAllSubjects);

// GET BY CLASS
router.get("/class/:class_id", authMiddleware, subjectController.getSubjectsByClass);

// GET BY ID
router.get("/:id", authMiddleware, subjectController.getSubjectById);

// UPDATE
router.post("/update/:id", authMiddleware, subjectController.updateSubject);

// DELETE
router.post("/delete/:id", authMiddleware, subjectController.deleteSubject);

module.exports = router;