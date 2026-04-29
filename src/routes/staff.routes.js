// const express = require("express");
// const router = express.Router();

// const staffController = require("../controllers/staff.controller");

// router.get("/roles", staffController.getRoles);

// router.post("/", staffController.createStaff);

// router.get("/", staffController.getAllStaff);

// router.get("/:id", staffController.getStaffById);

// router.post("/:id", staffController.updateStaff);

// router.delete("/:id", staffController.deleteStaff);

// module.exports = router;


const express = require("express");
const router = express.Router();

const staffController = require("../controllers/staff.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// PUBLIC
router.get("/roles", staffController.getRoles);

// PROTECTED
router.post("/", authMiddleware, staffController.createStaff);

router.get("/", authMiddleware, staffController.getAllStaff);

router.get("/:id", authMiddleware, staffController.getStaffById);

// UPDATE (POST)
router.post("/update/:id", authMiddleware, staffController.updateStaff);

// DELETE (POST)
router.post("/delete/:id", authMiddleware, staffController.deleteStaff);

module.exports = router;