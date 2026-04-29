const { pool } = require("../config/db");

const Exam = {

//  CREATE
createExam: async (data) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // validation 🔥
    if (!data.is_all_classes && !data.targets?.length) {
      throw new Error("Targets required when is_all_classes is false");
    }

    // 1. Insert exam
    const [result] = await conn.execute(
      `INSERT INTO exams_table 
      (school_id, exam_name, exam_type, term, exam_start_date, exam_end_date, is_all_classes)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.school_id,
        data.exam_name,
        data.exam_type,
        data.term,
        data.exam_start_date,
        data.exam_end_date,
        data.is_all_classes,
      ]
    );

    const exam_id = result.insertId;

    // 2. Targets
    if (!data.is_all_classes) {
      for (let t of data.targets) {
        await conn.execute(
          `INSERT INTO exam_targets (exam_id, class_id, section_id)
           VALUES (?, ?, ?)`,
          [exam_id, t.class_id, t.section_id]
        );
      }
    }

    // 3. Schedule
    if (data.schedule?.length) {
      for (let s of data.schedule) {
        await conn.execute(
          `INSERT INTO exam_schedule 
          (exam_id, subject_name, exam_date, start_time, end_time)
          VALUES (?, ?, ?, ?, ?)`,
          [
            exam_id,
            s.subject_name,
            s.exam_date,
            s.start_time,
            s.end_time
          ]
        );
      }
    }

    await conn.commit();
    return { exam_id };

  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
},

getExams: async (school_id) => {
  const [exams] = await pool.execute(
    `SELECT 
      e.*,
      CASE
        WHEN CURDATE() < e.exam_start_date THEN 'upcoming'
        WHEN CURDATE() BETWEEN e.exam_start_date AND e.exam_end_date THEN 'ongoing'
        ELSE 'done'
      END AS status
    FROM exams_table e
    WHERE e.school_id = ?
    ORDER BY e.exam_id DESC`,
    [school_id]
  );

  //  attach targets per exam
  for (let exam of exams) {

    if (!exam.is_all_classes) {
      const [targets] = await pool.execute(
        `SELECT 
          c.class_id,
          c.class_name,
          s.section_id,
          s.section_name
        FROM exam_targets t
        JOIN classes_table c ON t.class_id = c.class_id
        JOIN sections_table s ON t.section_id = s.section_id
        WHERE t.exam_id = ?`,
        [exam.exam_id]
      );

      exam.targets = targets;

    } else {
      exam.targets = "ALL";
    }
  }

  return exams;
},

// GET DETAILS (WITH STATUS )
getExamDetails: async (exam_id) => {

  const [exam] = await pool.execute(
    `SELECT *,
      CASE
        WHEN CURDATE() < exam_start_date THEN 'upcoming'
        WHEN CURDATE() BETWEEN exam_start_date AND exam_end_date THEN 'ongoing'
        ELSE 'done'
      END AS status
    FROM exams_table
    WHERE exam_id = ?`,
    [exam_id]
  );

  const [targets] = await pool.execute(
    `SELECT * FROM exam_targets WHERE exam_id = ?`,
    [exam_id]
  );

  const [schedule] = await pool.execute(
    `SELECT * FROM exam_schedule 
     WHERE exam_id = ?
     ORDER BY exam_date ASC`,
    [exam_id]
  );

  return {
    exam: exam[0],
    targets,
    schedule
  };
},

// UPDATE
updateExam: async (exam_id, data) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    if (!data.is_all_classes && !data.targets?.length) {
      throw new Error("Targets required when is_all_classes is false");
    }

    // 1. Update exam
    await conn.execute(
      `UPDATE exams_table SET
        exam_name = ?,
        exam_type = ?,
        term = ?,
        exam_start_date = ?,
        exam_end_date = ?,
        is_all_classes = ?,
      WHERE exam_id = ?`,
      [
        data.exam_name,
        data.exam_type,
        data.term,
        data.exam_start_date,
        data.exam_end_date,
        data.is_all_classes,
        exam_id
      ]
    );

    // 2. Delete old
    await conn.execute(`DELETE FROM exam_targets WHERE exam_id = ?`, [exam_id]);
    await conn.execute(`DELETE FROM exam_schedule WHERE exam_id = ?`, [exam_id]);

    // 3. Insert new targets
    if (!data.is_all_classes) {
      for (let t of data.targets) {
        await conn.execute(
          `INSERT INTO exam_targets (exam_id, class_id, section_id)
           VALUES (?, ?, ?)`,
          [exam_id, t.class_id, t.section_id]
        );
      }
    }

    // 4. Insert new schedule
    if (data.schedule?.length) {
      for (let s of data.schedule) {
        await conn.execute(
          `INSERT INTO exam_schedule 
          (exam_id, subject_name, exam_date, start_time, end_time)
          VALUES (?, ?, ?, ?, ?)`,
          [
            exam_id,
            s.subject_name,
            s.exam_date,
            s.start_time,
            s.end_time
          ]
        );
      }
    }

    await conn.commit();

  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
},

// DELETE
deleteExam: async (exam_id) => {
  await pool.execute(`DELETE FROM exams_table WHERE exam_id = ?`, [exam_id]);
},

getExamSchedule: async (exam_id) => {
  const [rows] = await pool.execute(
    `SELECT 
      subject_name,
      exam_date,
      start_time,
      end_time
     FROM exam_schedule
     WHERE exam_id = ?
     ORDER BY exam_date ASC`,
    [exam_id]
  );

  return rows;
}

};

module.exports = Exam;