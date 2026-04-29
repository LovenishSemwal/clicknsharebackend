const { pool } = require("../config/db");

const School = {
  // CREATE
  create: async (data) => {
    const sql = `
      INSERT INTO school_table (
        school_code,
        school_name,
        school_email,
        school_phone,
        school_address,
        current_academic_year,
        session_start_date
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(sql, [
      data.school_code,
      data.school_name,
      data.school_email,
      data.school_phone,
      data.school_address,
      data.current_academic_year,
      data.session_start_date,
    ]);

    return result;
  },

  // READ ALL
  getAll: async () => {
    const [rows] = await pool.execute(
      `SELECT * FROM school_table ORDER BY school_id DESC`
    );
    return rows;
  },

  // READ BY ID
  getById: async (school_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM school_table WHERE school_id = ?`,
      [school_id]
    );
    return rows;
  },

  getByEmailAndCode: async (school_email, school_code) => {
  const [rows] = await pool.execute(
    `SELECT * FROM school_table WHERE school_email = ? AND school_code = ?`,
    [school_email, school_code]
  );

  return rows[0];
},

  // UPDATE
  update: async (school_id, data) => {
    const sql = `
      UPDATE school_table
      SET
        school_code = ?,
        school_name = ?,
        school_email = ?,
        school_phone = ?,
        school_address = ?,
        current_academic_year = ?,
        session_start_date = ?
      WHERE school_id = ?
    `;

    const [result] = await pool.execute(sql, [
      data.school_code,
      data.school_name,
      data.school_email,
      data.school_phone,
      data.school_address,
      data.current_academic_year,
      data.session_start_date,
      school_id,
    ]);

    return result;
  },

  // DELETE
  delete: async (school_id) => {
    const [result] = await pool.execute(
      `DELETE FROM school_table WHERE school_id = ?`,
      [school_id]
    );
    return result;
  },
};

module.exports = School;
