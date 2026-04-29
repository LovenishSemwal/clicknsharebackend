const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const {
  createOrUpdatePayroll,
  getMonthlyPayroll,
  getPayrollSummary,
  markAsPaid,
  deletePayroll
} = require("../controllers/staffPayroll.controller");

router.use(authMiddleware);

// Create / Update
router.post("/save", createOrUpdatePayroll);

// Monthly list
router.get("/", getMonthlyPayroll);

// Dashboard summary
router.get("/summary", getPayrollSummary);

// Mark paid
router.post("/pay/:payroll_id", markAsPaid);

// Delete
router.post("/delete/:payroll_id", deletePayroll);

module.exports = router;