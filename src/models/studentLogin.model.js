// const { pool } = require("../config/db");

// const StudentLoginModel = {

//   async findStudentByAdmissionAndPhone(admissionNo, phone) {
//     const [rows] = await pool.execute(
//       `SELECT student_id 
//        FROM students_table 
//        WHERE stu_admission_no = ? AND stu_phone = ?`,
//       [admissionNo, phone]
//     );
//     return rows[0];
//   },

//   async upsertOtp(student_id, admissionNo, phone, otp, expiry) {
//     const sql = `
//       INSERT INTO student_login
//         (student_id, stu_admission_no, stu_phone, otp_code, otp_expires_at)
//       VALUES (?, ?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE
//         otp_code = VALUES(otp_code),
//         otp_expires_at = VALUES(otp_expires_at),
//         is_verified = FALSE
//     `;

//     await pool.execute(sql, [
//       student_id,
//       admissionNo,
//       phone,
//       otp,
//       expiry,
//     ]);
//   },

//   async verifyOtp(admissionNo, otp) {
//     const [rows] = await pool.execute(
//       `SELECT student_id 
//        FROM student_login
//        WHERE stu_admission_no = ?
//          AND otp_code = ?
//          AND otp_expires_at > NOW()`,
//       [admissionNo, otp]
//     );

//     return rows[0];
//   },

//   async markVerified(student_id) {
//     await pool.execute(
//       `UPDATE student_login
//        SET is_verified = TRUE,
//            otp_code = NULL,
//            otp_expires_at = NULL
//        WHERE student_id = ?`,
//       [student_id]
//     );
//   },
// };

// module.exports = StudentLoginModel;


const { pool } = require("../config/db");

const StudentLoginModel = {

  // STEP 1: Find student using school + admission no
  async findStudentBySchoolAdmission(school_id, admissionNo) {
    const [rows] = await pool.execute(
      `SELECT student_id, stu_phone
       FROM students_table
       WHERE school_id = ?
         AND stu_admission_no = ?`,
      [school_id, admissionNo]
    );

    return rows[0]; // undefined if not found
  },

  // STEP 2: Insert / Update OTP (1 login per student)
  async upsertOtp(student_id, admissionNo, phone, otp, expiry) {
    const sql = `
      INSERT INTO student_login
        (student_id, stu_admission_no, stu_phone, otp_code, otp_expires_at)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        otp_code = VALUES(otp_code),
        otp_expires_at = VALUES(otp_expires_at),
        is_verified = FALSE
    `;

    await pool.execute(sql, [
      student_id,
      admissionNo,
      phone,
      otp,
      expiry,
    ]);
  },

  // STEP 3: Verify OTP using school + admission no
  async verifyOtp(school_id, admissionNo, otp) {
    const [rows] = await pool.execute(
      `SELECT sl.student_id
       FROM student_login sl
       JOIN students_table s ON sl.student_id = s.student_id
       WHERE s.school_id = ?
         AND s.stu_admission_no = ?
         AND sl.otp_code = ?
         AND sl.otp_expires_at > NOW()`,
      [school_id, admissionNo, otp]
    );

    return rows[0];
  },

  // STEP 4: Mark login verified
  async markVerified(student_id) {
    await pool.execute(
      `UPDATE student_login
       SET is_verified = TRUE,
           otp_code = NULL,
           otp_expires_at = NULL
       WHERE student_id = ?`,
      [student_id]
    );
  },
};

module.exports = StudentLoginModel;
