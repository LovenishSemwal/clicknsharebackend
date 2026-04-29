const { pool } = require("../config/db");

const HomeworkModel = {

  async createHomework(data) {
    const sql = `
      INSERT INTO homework_table (
        school_id, class_id, section_id, subject_id, staff_id,
        title, description, assigned_date, due_date, file_url
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(sql, [
      data.school_id,
      data.class_id,
      data.section_id,
      data.subject_id,
      data.staff_id,
      data.title,
      data.description,
      data.assigned_date,
      data.due_date,
      data.file_url || null
    ]);

    return result;
  },

  async getHomeworkByClass(school_id, class_id, section_id) {
    const [rows] = await pool.execute(
      `SELECT h.*, s.subject_name
       FROM homework_table h
       JOIN subjects_table s ON h.subject_id = s.subject_id
       WHERE h.school_id = ? AND h.class_id = ? AND h.section_id = ?
       ORDER BY h.created_at DESC`,
      [school_id, class_id, section_id]
    );
    return rows;
  },

  async getStudentHomework(student_id) {
    const [rows] = await pool.execute(
      `SELECT 
        h.homework_id,
        h.title,
        h.description,
        h.due_date,
        h.file_url,
        s.subject_name,
        COALESCE(hs.status, 'pending') AS status
      FROM students_table st
      JOIN homework_table h 
        ON st.class_id = h.class_id AND st.section_id = h.section_id
      JOIN subjects_table s ON h.subject_id = s.subject_id
      LEFT JOIN homework_submissions hs 
        ON hs.homework_id = h.homework_id AND hs.student_id = st.student_id
      WHERE st.student_id = ?
      ORDER BY h.due_date ASC`,
      [student_id]
    );
    return rows;
  },

  async submitHomework(data) {
    const [result] = await pool.execute(
      `INSERT INTO homework_submissions 
        (homework_id, student_id, status, file_url, submitted_at)
       VALUES (?, ?, 'submitted', ?, NOW())
       ON DUPLICATE KEY UPDATE
        status = 'submitted',
        file_url = VALUES(file_url),
        submitted_at = NOW()`,
      [data.homework_id, data.student_id, data.file_url]
    );
    return result;
  },

  async getSubmissions(homework_id) {
    const [rows] = await pool.execute(
      `SELECT 
        st.student_id,
        st.stu_first_name,
        COALESCE(hs.status, 'pending') AS status
      FROM students_table st
      LEFT JOIN homework_submissions hs
        ON st.student_id = hs.student_id AND hs.homework_id = ?
      WHERE st.class_id = (SELECT class_id FROM homework_table WHERE homework_id = ?)
      AND st.section_id = (SELECT section_id FROM homework_table WHERE homework_id = ?)`,
      [homework_id, homework_id, homework_id]
    );
    return rows;
  }
};

module.exports = HomeworkModel;