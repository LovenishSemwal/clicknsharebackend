const { pool } = require("../config/db");

const Subject = {

  // CREATE
  create: async (data) => {
    const [result] = await pool.execute(
      `INSERT INTO subjects_table (class_id, subject_name)
       VALUES (?, ?)`,
      [data.class_id, data.subject_name]
    );
    return result;
  },

  // GET ALL
  getAll: async () => {
    const [rows] = await pool.execute(
      `SELECT * FROM subjects_table ORDER BY subject_id DESC`
    );
    return rows;
  },

  // GET BY ID
  getById: async (subject_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM subjects_table WHERE subject_id = ?`,
      [subject_id]
    );
    return rows;
  },

  // GET BY CLASS
  getByClassId: async (class_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM subjects_table WHERE class_id = ?`,
      [class_id]
    );
    return rows;
  },

  // UPDATE
  update: async (subject_id, data) => {
    const [result] = await pool.execute(
      `UPDATE subjects_table
       SET class_id = ?, subject_name = ?
       WHERE subject_id = ?`,
      [data.class_id, data.subject_name, subject_id]
    );
    return result;
  },

  // DELETE
  delete: async (subject_id) => {
    const [result] = await pool.execute(
      `DELETE FROM subjects_table WHERE subject_id = ?`,
      [subject_id]
    );
    return result;
  },

  // 🔐 CHECK CLASS OWNERSHIP
  checkClassOwnership: async (class_id, school_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM classes_table 
       WHERE class_id = ? AND school_id = ?`,
      [class_id, school_id]
    );
    return rows;
  },

  // 🔐 CHECK SUBJECT OWNERSHIP
  checkSubjectOwnership: async (subject_id, school_id) => {
    const [rows] = await pool.execute(
      `SELECT s.*
       FROM subjects_table s
       JOIN classes_table c ON s.class_id = c.class_id
       WHERE s.subject_id = ? AND c.school_id = ?`,
      [subject_id, school_id]
    );
    return rows;
  }

};

module.exports = Subject;