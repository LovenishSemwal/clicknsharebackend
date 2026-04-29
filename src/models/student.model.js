// const { pool } = require("../config/db");

// const StudentModel = {
//   async createStudent(data) {
//     // 1️⃣ Resolve school_id from school_code
//     const [schoolRows] = await pool.execute(
//       "SELECT school_id FROM school_table WHERE school_code = ?",
//       [data.school_code]
//     );

//     if (schoolRows.length === 0) {
//       throw new Error("Invalid school code");
//     }

//     const school_id = schoolRows[0].school_id;

//     const sql = `
// INSERT INTO students_table (
//   school_id,
//   school_code,
//   stu_first_name,
//   stu_last_name,
//   stu_admission_no,
//   class_id,
//   section_id,
//   stu_gender,
//   stu_dob,
//   stu_phone,
//   stu_email,
//   stu_address
// )
// VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// `;

//     const [result] = await pool.execute(sql, [
//       school_id,
//       data.school_code,
//       data.stu_first_name,
//       data.stu_last_name,
//       data.stu_admission_no,
//       data.class_id,
//       data.section_id,
//       data.stu_gender,
//       data.stu_dob,
//       data.stu_phone,
//       data.stu_email,
//       data.stu_address,
//     ]);

//     return result;
//   },

//   // ⬇️ everything below stays the same ⬇️

//   async getAllStudents() {
//     const [rows] = await pool.execute(
//       "SELECT * FROM students_table ORDER BY student_id DESC"
//     );
//     return rows;
//   },

//   async getStudentById(student_id) {
//     const [rows] = await pool.execute(
//       "SELECT * FROM students_table WHERE student_id = ?",
//       [student_id]
//     );
//     return rows[0];
//   },

//   async updateStudent(student_id, data) {
//   const sql = `
// UPDATE students_table SET
//   stu_first_name = ?,
//   stu_last_name = ?,
//   stu_admission_no = ?,
//   class_id = ?,
//   section_id = ?,
//   stu_gender = ?,
//   stu_dob = ?,
//   stu_phone = ?,
//   stu_email = ?,
//   stu_address = ?
// WHERE student_id = ?
// `;

//   const [result] = await pool.execute(sql, [
//     data.stu_first_name,
//     data.stu_last_name,
//     data.stu_admission_no,
//     data.class_id,
//     data.section_id,
//     data.stu_gender,
//     data.stu_dob,
//     data.stu_phone,
//     data.stu_email,
//     data.stu_address,
//     student_id,
//   ]);

//   return result;
// },

//   async deleteStudent(student_id) {
//     const [result] = await pool.execute(
//       "DELETE FROM students_table WHERE student_id = ?",
//       [student_id]
//     );
//     return result;
//   },
// };

// module.exports = StudentModel;




const { pool } = require("../config/db");

const StudentModel = {

  async createStudent(data) {
    const [schoolRows] = await pool.execute(
      "SELECT school_id FROM school_table WHERE school_code = ?",
      [data.school_code]
    );

    if (schoolRows.length === 0) {
      throw new Error("Invalid school code");
    }

    const school_id = schoolRows[0].school_id;

    const sql = `
INSERT INTO students_table (
  school_id,
  school_code,
  stu_first_name,
  stu_last_name,
  stu_admission_no,
  class_id,
  section_id,
  stu_gender,
  stu_dob,
  stu_phone,
  stu_email,
  stu_address
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`;

    const [result] = await pool.execute(sql, [
      school_id,
      data.school_code,
      data.stu_first_name,
      data.stu_last_name,
      data.stu_admission_no,
      data.class_id,
      data.section_id,
      data.stu_gender,
      data.stu_dob,
      data.stu_phone,
      data.stu_email,
      data.stu_address,
    ]);

    return result;
  },

  // ✅ FILTER BY SCHOOL
  async getAllStudents(school_id) {
    const [rows] = await pool.execute(
      "SELECT * FROM students_table WHERE school_id = ? ORDER BY student_id DESC",
      [school_id]
    );
    return rows;
  },

  async getStudentById(student_id) {
    const [rows] = await pool.execute(
      "SELECT * FROM students_table WHERE student_id = ?",
      [student_id]
    );
    return rows[0];
  },

  async updateStudent(student_id, data) {
    const sql = `
UPDATE students_table SET
  stu_first_name = ?,
  stu_last_name = ?,
  stu_admission_no = ?,
  class_id = ?,
  section_id = ?,
  stu_gender = ?,
  stu_dob = ?,
  stu_phone = ?,
  stu_email = ?,
  stu_address = ?
WHERE student_id = ?
`;

    const [result] = await pool.execute(sql, [
      data.stu_first_name,
      data.stu_last_name,
      data.stu_admission_no,
      data.class_id,
      data.section_id,
      data.stu_gender,
      data.stu_dob,
      data.stu_phone,
      data.stu_email,
      data.stu_address,
      student_id,
    ]);

    return result;
  },

  async deleteStudent(student_id) {
    const [result] = await pool.execute(
      "DELETE FROM students_table WHERE student_id = ?",
      [student_id]
    );
    return result;
  },
};

module.exports = StudentModel;