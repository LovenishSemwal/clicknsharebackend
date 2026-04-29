const {
  savePayroll,
  getPayrollList,
  getSummary,
  updatePaymentStatus,
  removePayroll
} = require("../models/staffPayroll.model");

// CREATE / UPDATE
const createOrUpdatePayroll = async (req, res) => {
  try {
    const school_id = req.school_id;

    const {
      staff_id,
      month,
      year,
      basic_salary,
      allowances,
      deductions
    } = req.body;

    if (!staff_id || !month || !year || !basic_salary) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const net_salary = (basic_salary + (allowances || 0)) - (deductions || 0);

    await savePayroll({
      staff_id,
      school_id,
      month,
      year,
      basic_salary,
      allowances,
      deductions,
      net_salary
    });

    res.json({ success: true, message: "Payroll saved" });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET MONTHLY LIST
const getMonthlyPayroll = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { month, year } = req.query;

    const data = await getPayrollList(school_id, month, year);

    res.json({ success: true, data });

  } catch (err) {
    res.status(500).json({ success: false });
  }
};

// SUMMARY
const getPayrollSummary = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { month, year } = req.query;

    const summary = await getSummary(school_id, month, year);

    res.json({ success: true, summary });

  } catch (err) {
    res.status(500).json({ success: false });
  }
};

// MARK AS PAID
const markAsPaid = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { payroll_id } = req.params;

    await updatePaymentStatus(payroll_id, school_id);

    res.json({ success: true, message: "Marked as paid" });

  } catch (err) {
    res.status(500).json({ success: false });
  }
};

// DELETE
const deletePayroll = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { payroll_id } = req.params;

    await removePayroll(payroll_id, school_id);

    res.json({ success: true, message: "Deleted" });

  } catch (err) {
    res.status(500).json({ success: false });
  }
};

module.exports = {
  createOrUpdatePayroll,
  getMonthlyPayroll,
  getPayrollSummary,
  markAsPaid,
  deletePayroll
};