// const express = require("express");
// const router = express.Router();
// const classController = require("../controllers/class.controller");

// router.post("/",classController.createClass);
// router.get("/:school_id",classController.getClassesBySchool);
// router.put("/:class_id",classController.updateClass);
// router.delete("/:class_id",classController.deleteClass);

// module.exports = router;


const express = require("express");
const router = express.Router();
const classController = require("../controllers/class.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// CREATE
router.post("/", authMiddleware, classController.createClass);

// GET ALL (my school classes)
router.get("/", authMiddleware, classController.getClassesBySchool);

// UPDATE (POST instead of PUT)
router.post("/update/:class_id", authMiddleware, classController.updateClass);

// DELETE (POST instead of DELETE)
router.post("/delete/:class_id", authMiddleware, classController.deleteClass);

module.exports = router;