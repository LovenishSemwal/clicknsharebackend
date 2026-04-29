const { pool } = require("../config/db");

const Timetable = {

  // CREATE
  create: async (data) => {
  const [result] = await pool.execute(
    `INSERT INTO timetable_table 
    (class_id, section_id, subject_id, staff_id, day_of_week, start_time, end_time, period_type)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.class_id,
      data.section_id,
      data.subject_id,
      data.staff_id,
      data.day_of_week,
      data.start_time,
      data.end_time,
      data.period_type 
    ]
  );
  return result;
},

  // GET WITH JOINS
  getByClassSection: async (class_id, section_id) => {
    const [rows] = await pool.execute(`
      SELECT 
        t.*,
        sub.subject_name,
        st.staff_name
      FROM timetable_table t
      JOIN subjects_table sub ON t.subject_id = sub.subject_id
      JOIN staff_table st ON t.staff_id = st.staff_id
      WHERE t.class_id = ? AND t.section_id = ?
      ORDER BY t.start_time ASC
    `, [class_id, section_id]);

    return rows;
  },

  // DELETE
  delete: async (timetable_id) => {
    const [result] = await pool.execute(
      `DELETE FROM timetable_table WHERE timetable_id = ?`,
      [timetable_id]
    );
    return result;
  },

  // 🔐 CHECK CLASS
  checkClass: async (class_id, school_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM classes_table WHERE class_id=? AND school_id=?`,
      [class_id, school_id]
    );
    return rows;
  },

  // 🔐 CHECK SECTION
  checkSection: async (section_id, class_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM sections_table WHERE section_id=? AND class_id=?`,
      [section_id, class_id]
    );
    return rows;
  },

  // 🔐 CHECK SUBJECT
  checkSubject: async (subject_id, class_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM subjects_table WHERE subject_id=? AND class_id=?`,
      [subject_id, class_id]
    );
    return rows;
  },

  // 🔐 CHECK STAFF
  checkStaff: async (staff_id, school_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM staff_table WHERE staff_id=? AND school_id=?`,
      [staff_id, school_id]
    );
    return rows;
  },

  // 🔐 OWNERSHIP CHECK
  checkOwnership: async (timetable_id, school_id) => {
    const [rows] = await pool.execute(`
      SELECT t.*
      FROM timetable_table t
      JOIN classes_table c ON t.class_id = c.class_id
      WHERE t.timetable_id = ? AND c.school_id = ?
    `, [timetable_id, school_id]);

    return rows;
  }

};

module.exports = Timetable;