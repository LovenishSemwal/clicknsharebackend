const { pool } = require("../config/db");

// SAVE (INSERT + UPDATE)
const savePayroll = async (data) => {

  const [result] = await pool.query(
    `INSERT INTO staff_payroll_table
    (staff_id, school_id, month, year, basic_salary, allowances, deductions, net_salary)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      basic_salary = VALUES(basic_salary),
      allowances = VALUES(allowances),
      deductions = VALUES(deductions),
      net_salary = VALUES(net_salary)`,
    [
      data.staff_id,
      data.school_id,
      data.month,
      data.year,
      data.basic_salary,
      data.allowances || 0,
      data.deductions || 0,
      data.net_salary
    ]
  );

  return result;
};

// GET LIST
const getPayrollList = async (school_id, month, year) => {

  const [rows] = await pool.query(
    `SELECT 
      p.*,
      s.first_name,
      s.last_name,
      s.department
     FROM staff_payroll_table p
     JOIN staff_table s ON p.staff_id = s.staff_id
     WHERE p.school_id = ? AND p.month = ? AND p.year = ?
     ORDER BY s.first_name`,
    [school_id, month, year]
  );

  return rows;
};

// SUMMARY
const getSummary = async (school_id, month, year) => {

  const [rows] = await pool.query(
    `SELECT
      SUM(net_salary) AS total_payroll,
      SUM(CASE WHEN payment_status = 'Paid' THEN net_salary ELSE 0 END) AS paid,
      SUM(CASE WHEN payment_status = 'Pending' THEN net_salary ELSE 0 END) AS pending
     FROM staff_payroll_table
     WHERE school_id = ? AND month = ? AND year = ?`,
    [school_id, month, year]
  );

  return rows[0];
};

// MARK PAID
const updatePaymentStatus = async (payroll_id, school_id) => {

  const [result] = await pool.query(
    `UPDATE staff_payroll_table
     SET payment_status = 'Paid', payment_date = CURDATE()
     WHERE payroll_id = ? AND school_id = ?`,
    [payroll_id, school_id]
  );

  return result;
};

// DELETE
const removePayroll = async (payroll_id, school_id) => {

  const [result] = await pool.query(
    `DELETE FROM staff_payroll_table
     WHERE payroll_id = ? AND school_id = ?`,
    [payroll_id, school_id]
  );

  return result;
};

module.exports = {
  savePayroll,
  getPayrollList,
  getSummary,
  updatePaymentStatus,
  removePayroll
};