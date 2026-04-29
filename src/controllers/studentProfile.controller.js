// const { pool } = require('../config/db');

// exports.getStudentProfile = async (req, res) => {
//     try {
//         const { student_id } = req.params;

//         const [rows] = await pool.execute(`
//             SELECT 
//                 s.stu_first_name,
//                 s.stu_last_name,
//                 s.stu_class,
//                 s.stu_section,
//                 s.stu_phone,
//                 s.stu_admission_no,
//                 sc.school_name,
//                 fe.face_image_url
//             FROM students_table s
//             JOIN school_table sc ON s.school_id = sc.school_id
//             LEFT JOIN student_face_embeddings fe ON fe.student_id = s.student_id
//             WHERE s.student_id = ?
//             LIMIT 1
//         `, [student_id]);

//         if (rows.length === 0) {
//             return res.status(404).json({ error: 'Student not found' });
//         }

//         const student = rows[0];

//         res.json({
//             success: true,
//             student: {
//                 name: `${student.stu_first_name} ${student.stu_last_name || ''}`.trim(),
//                 class: `${student.stu_class} - ${student.stu_section}`,
//                 phone: student.stu_phone,
//                 admission_no: student.stu_admission_no,
//                 school_name: student.school_name,
//                 face_image_url: student.face_image_url
//                     ? `http://localhost:5000${student.face_image_url}`
//                     : null,
//             }
//         });

//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// const { pool } = require('../config/db');

// exports.getStudentProfile = async (req, res) => {
//   try {
//     const { student_id } = req.params;

//     const [rows] = await pool.execute(`
//       SELECT 
//         s.stu_first_name,
//         s.stu_last_name,
//         c.class_name,
//         sec.section_name,
//         s.stu_phone,
//         s.stu_admission_no,
//         sc.school_name,
//         fe.face_image_url
//       FROM students_table s
//       JOIN school_table sc 
//         ON s.school_id = sc.school_id
//       JOIN classes_table c 
//         ON s.class_id = c.class_id
//       JOIN sections_table sec 
//         ON s.section_id = sec.section_id
//       LEFT JOIN student_face_embeddings fe 
//         ON fe.student_id = s.student_id
//       WHERE s.student_id = ?
//       LIMIT 1
//     `, [student_id]);

//     if (rows.length === 0) {
//       return res.status(404).json({ error: 'Student not found' });
//     }

//     const student = rows[0];

//     res.json({
//       success: true,
//       student: {
//         name: `${student.stu_first_name} ${student.stu_last_name || ''}`.trim(),
//         class: `${student.class_name} - ${student.section_name}`,
//         phone: student.stu_phone,
//         admission_no: student.stu_admission_no,
//         school_name: student.school_name,
//         face_image_url: student.face_image_url
//           ? `http://localhost:5000${student.face_image_url}`
//           : null,
//       }
//     });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };








// const { pool } = require('../config/db');

// exports.getMyProfile = async (req, res) => {
//   try {
//     const student_id = req.student_id; // ✅ from JWT

//     const [rows] = await pool.execute(`
//       SELECT 
//         s.student_id,
//         s.stu_first_name,
//         s.stu_last_name,
//         c.class_name,
//         sec.section_name,
//         s.stu_phone,
//         s.stu_admission_no,
//         sc.school_name,
//         fe.face_image_url
//       FROM students_table s
//       JOIN school_table sc 
//         ON s.school_id = sc.school_id
//       JOIN classes_table c 
//         ON s.class_id = c.class_id
//       JOIN sections_table sec 
//         ON s.section_id = sec.section_id
//       LEFT JOIN student_face_embeddings fe 
//         ON fe.student_id = s.student_id
//       WHERE s.student_id = ?
//       LIMIT 1
//     `, [student_id]);

//     if (rows.length === 0) {
//       return res.status(404).json({ error: 'Student not found' });
//     }

//     const student = rows[0];

//     res.json({
//   success: true,
//   student: {
//     student_id: student.student_id,   // ← YEH ADD KARO
//     name: `${student.stu_first_name} ${student.stu_last_name}`.trim(),
//     class: `${student.class_name} - ${student.section_name}`,
//     phone: student.stu_phone,
//     admission_no: student.stu_admission_no,
//     school_name: student.school_name,
//     face_image_url: student.face_image_url
//       ? `http://localhost:5000${student.face_image_url}`
//       : null,
//   }
// });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };