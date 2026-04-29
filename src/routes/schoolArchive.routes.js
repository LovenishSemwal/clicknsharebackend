const express = require("express");
const router = express.Router();

const controller = require("../controllers/schoolArchive.controller.js");
const upload = require("../middlewares/upload.middleware.js");

// 🔥 MULTIPLE FILES UPLOAD
router.post(
  "/upload",
  upload.array("media", 50), 
  controller.createMedia
);

// READ
router.get("/events/:school_id", controller.getEventsBySchool);
router.get("/:archive_id", controller.getSingleMedia);

// UPDATE
router.put("/:archive_id", controller.updateEventName);

// DELETE
router.delete("/:archive_id", controller.deleteMedia);

module.exports = router;
