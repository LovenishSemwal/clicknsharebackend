const { pool } = require("../config/db");

const ResultModel = {

  // ✅ CREATE RESULT
  async createResult(data, school_id) {
    try {
      const [student] = await pool.execute(
        "SELECT student_id FROM students_table WHERE student_id = ? AND school_id = ?",
        [data.student_id, school_id]
      );

      if (student.length === 0) {
        throw new Error("Student does not belong to your school");
      }

      const [result] = await pool.execute(`
        INSERT INTO results_table (
          exam_id,
          student_id,
          subject_id,
          marks_obtained,
          max_marks,
          grade,
          remarks
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [
        data.exam_id,
        data.student_id,
        data.subject_id,
        data.marks_obtained,
        data.max_marks,
        data.grade,
        data.remarks
      ]);

      return result;

    } catch (err) {
      if (err.code === "ER_DUP_ENTRY") {
        throw new Error("Result already exists");
      }
      throw err;
    }
  },

  // ✅ STUDENT SUBJECT RESULTS
  async getMyResults(student_id) {
    const [rows] = await pool.execute(`
      SELECT r.*, sub.subject_name
      FROM results_table r
      JOIN subjects_table sub ON r.subject_id = sub.subject_id
      WHERE r.student_id = ?
    `, [student_id]);

    return rows;
  },

  // ✅ DASHBOARD (GPA + BEST + WEAK)
  async getStudentDashboard(student_id) {
    const [rows] = await pool.execute(`
      SELECT 
        SUM(r.marks_obtained) AS total_marks,
        SUM(r.max_marks) AS total_max_marks,
        ROUND((SUM(r.marks_obtained)/SUM(r.max_marks))*100,2) AS percentage,
        ROUND(((SUM(r.marks_obtained)/SUM(r.max_marks))*100)/25,2) AS gpa,
        COUNT(DISTINCT r.exam_id) AS total_exams
      FROM results_table r
      WHERE r.student_id = ?
    `, [student_id]);

    const [best] = await pool.execute(`
      SELECT sub.subject_name
      FROM results_table r
      JOIN subjects_table sub ON r.subject_id = sub.subject_id
      WHERE r.student_id = ?
      ORDER BY r.marks_obtained DESC
      LIMIT 1
    `, [student_id]);

    const [weak] = await pool.execute(`
      SELECT sub.subject_name
      FROM results_table r
      JOIN subjects_table sub ON r.subject_id = sub.subject_id
      WHERE r.student_id = ?
      ORDER BY r.marks_obtained ASC
      LIMIT 1
    `, [student_id]);

    return {
      ...rows[0],
      best_subject: best[0] || null,
      weak_subject: weak[0] || null
    };
  },

  // ✅ EXAM RESULT + SUMMARY
  async getExamResult(student_id, exam_id) {
    const [subjects] = await pool.execute(`
      SELECT r.*, sub.subject_name
      FROM results_table r
      JOIN subjects_table sub ON r.subject_id = sub.subject_id
      WHERE r.student_id = ? AND r.exam_id = ?
    `, [student_id, exam_id]);

    const [summary] = await pool.execute(`
      SELECT 
        SUM(marks_obtained) AS total,
        SUM(max_marks) AS max,
        ROUND((SUM(marks_obtained)/SUM(max_marks))*100,2) AS percentage
      FROM results_table
      WHERE student_id = ? AND exam_id = ?
    `, [student_id, exam_id]);

    return {
      subjects,
      summary: summary[0]
    };
  },

  // ✅ RANK
  async getStudentRank(student_id, exam_id) {
    const [rows] = await pool.execute(`
      SELECT student_id, percentage,
      RANK() OVER (ORDER BY percentage DESC) AS rank_position
      FROM (
        SELECT 
          s.student_id,
          (SUM(r.marks_obtained)/SUM(r.max_marks))*100 AS percentage
        FROM results_table r
        JOIN students_table s ON r.student_id = s.student_id
        WHERE r.exam_id = ?
        GROUP BY s.student_id
      ) ranked
    `, [exam_id]);

    const student = rows.find(r => r.student_id == student_id);

    return {
      rank: student?.rank_position || null,
      total_students: rows.length
    };
  },

  // ✅ REPORT CARDS
  async getReportCards(student_id) {
    const [rows] = await pool.execute(`
      SELECT DISTINCT 
        e.exam_id,
        e.exam_name,
        e.exam_date
      FROM results_table r
      JOIN exams_table e ON r.exam_id = e.exam_id
      WHERE r.student_id = ?
      ORDER BY e.exam_date DESC
    `, [student_id]);

    return rows.map(r => ({
      ...r,
      status: "Available"
    }));
  }, 

  // 🔥 ADMIN CLASS DASHBOARD
async getClassDashboardStats(class_id, section_id, school_id) {
  const [rows] = await pool.execute(`
    SELECT 
      COUNT(*) AS total_students,

      ROUND(AVG(percentage), 2) AS class_average,

      ROUND(MAX(percentage), 2) AS highest_score,

      ROUND(
        (SUM(CASE WHEN percentage >= 33 THEN 1 ELSE 0 END) / COUNT(*)) * 100,
        2
      ) AS pass_rate

    FROM (
      SELECT 
        s.student_id,
        (SUM(r.marks_obtained)/SUM(r.max_marks))*100 AS percentage

      FROM results_table r
      JOIN students_table s ON r.student_id = s.student_id

      WHERE 
        s.class_id = ?
        AND s.section_id = ?
        AND s.school_id = ?

      GROUP BY s.student_id
    ) AS student_results
  `, [class_id, section_id, school_id]);

  return rows[0];
}, 

// 🔥 BULK INSERT (SINGLE STUDENT MULTIPLE SUBJECTS)
async createBulkResults(student_id, exam_id, results, school_id) {
  // check student belongs to school
  const [student] = await pool.execute(
    "SELECT student_id FROM students_table WHERE student_id = ? AND school_id = ?",
    [student_id, school_id]
  );

  if (student.length === 0) {
    throw new Error("Student not in your school");
  }

  const values = results.map(r => ([
    exam_id,
    student_id,
    r.subject_id,
    r.marks_obtained,
    r.max_marks,
    r.grade,
    r.remarks || null
  ]));

  try {
    await pool.query(`
      INSERT INTO results_table 
      (exam_id, student_id, subject_id, marks_obtained, max_marks, grade, remarks)
      VALUES ?
    `, [values]);

    return true;

  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      throw new Error("Some results already exist");
    }
    throw err;
  }
}

};

module.exports = ResultModel;