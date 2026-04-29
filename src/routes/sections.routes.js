// const express = require("express");
// const router = express.Router();
// const sectionController = require("../controllers/section.controller");

// router.post("/",sectionController.createSection);
// router.get("/:class_id",sectionController.getSectionsByClass);
// router.put("/:section_id",sectionController.updateSection);
// router.delete("/:section_id",sectionController.deleteSection);

// module.exports = router;

const express = require("express");
const router = express.Router();
const sectionController = require("../controllers/section.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// CREATE
router.post("/", authMiddleware, sectionController.createSection);

// GET
router.get("/:class_id", authMiddleware, sectionController.getSectionsByClass);

// UPDATE (POST)
router.post("/update/:section_id", authMiddleware, sectionController.updateSection);

// DELETE (POST)
router.post("/delete/:section_id", authMiddleware, sectionController.deleteSection);

module.exports = router;