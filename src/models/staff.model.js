// const { pool } = require("../config/db");

// const Staff = {

//   createStaff: async (data) => {

//     const query = `
//       INSERT INTO staff_table
//       (school_id, first_name, last_name, employee_id, email, phone, role, department, joining_date, salary)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;

//     const [result] = await pool.execute(query, [
//       data.school_id,
//       data.first_name,
//       data.last_name,
//       data.employee_id,
//       data.email,
//       data.phone,
//       data.role,
//       data.department,
//       data.joining_date,
//       data.salary
//     ]);

//     return result;
//   },

//   getAllStaff: async () => {

//     const [rows] = await pool.execute(`
//       SELECT 
//         s.*,
//         sc.school_name
//       FROM staff_table s
//       JOIN school_table sc 
//       ON s.school_id = sc.school_id
//       ORDER BY s.staff_id DESC
//     `);

//     return rows;
//   },

//   getStaffById: async (staff_id) => {

//     const [rows] = await pool.execute(
//       "SELECT * FROM staff_table WHERE staff_id = ?",
//       [staff_id]
//     );

//     return rows[0];
//   },

//   updateStaff: async (staff_id, data) => {

//     const query = `
//       UPDATE staff_table
//       SET
//         first_name = ?,
//         last_name = ?,
//         email = ?,
//         phone = ?,
//         role = ?,
//         department = ?,
//         joining_date = ?,
//         salary = ?
//       WHERE staff_id = ?
//     `;

//     const [result] = await pool.execute(query, [
//       data.first_name,
//       data.last_name,
//       data.email,
//       data.phone,
//       data.role,
//       data.department,
//       data.joining_date,
//       data.salary,
//       staff_id
//     ]);

//     return result;
//   },

//   deleteStaff: async (staff_id) => {

//     const [result] = await pool.execute(
//       "DELETE FROM staff_table WHERE staff_id = ?",
//       [staff_id]
//     );

//     return result;
//   }

// };

// module.exports = Staff;




const { pool } = require("../config/db");

const Staff = {

  createStaff: async (data) => {

    const query = `
      INSERT INTO staff_table
      (school_id, first_name, last_name, employee_id, email, phone, role, department, joining_date, salary)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(query, [
      data.school_id,
      data.first_name,
      data.last_name,
      data.employee_id,
      data.email,
      data.phone,
      data.role,
      data.department,
      data.joining_date,
      data.salary
    ]);

    return result;
  },

  getAllStaff: async (school_id) => {

    const [rows] = await pool.execute(`
      SELECT * FROM staff_table
      WHERE school_id = ?
      ORDER BY staff_id DESC
    `, [school_id]);

    return rows;
  },

  getStaffById: async (staff_id, school_id) => {

    const [rows] = await pool.execute(
      "SELECT * FROM staff_table WHERE staff_id = ? AND school_id = ?",
      [staff_id, school_id]
    );

    return rows[0];
  },

  updateStaff: async (staff_id, school_id, data) => {

    const query = `
      UPDATE staff_table
      SET
        first_name = ?,
        last_name = ?,
        email = ?,
        phone = ?,
        role = ?,
        department = ?,
        joining_date = ?,
        salary = ?
      WHERE staff_id = ? AND school_id = ?
    `;

    const [result] = await pool.execute(query, [
      data.first_name,
      data.last_name,
      data.email,
      data.phone,
      data.role,
      data.department,
      data.joining_date,
      data.salary,
      staff_id,
      school_id
    ]);

    return result;
  },

  deleteStaff: async (staff_id, school_id) => {

    const [result] = await pool.execute(
      "DELETE FROM staff_table WHERE staff_id = ? AND school_id = ?",
      [staff_id, school_id]
    );

    return result;
  }

};

module.exports = Staff;