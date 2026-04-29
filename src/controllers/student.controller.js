// const StudentModel = require("../models/student.model");

// exports.createStudent = async (req, res) => {
//   try {
//     const result = await StudentModel.createStudent(req.body);

//     res.status(201).json({
//       message: "Student created successfully",
//       student_id: result.insertId,
//     });
//   } catch (error) {
//     res.status(400).json({
//       message: error.message,
//     });
//   }
// };


// exports.getAllStudents = async (req, res) => {
//   try {
//     const students = await StudentModel.getAllStudents();
//     res.json(students);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// exports.getStudentById = async (req, res) => {
//   try {
//     const { student_id } = req.params;
//     const student = await StudentModel.getStudentById(student_id);

//     if (!student) {
//       return res.status(404).json({ message: "Student not found" });
//     }

//     res.json(student);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// exports.updateStudent = async (req, res) => {
//   try {
//     const { student_id } = req.params;
//     await StudentModel.updateStudent(student_id, req.body);
//     res.json({ message: "Student updated successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// exports.deleteStudent = async (req, res) => {
//   try {
//     const { student_id } = req.params;
//     await StudentModel.deleteStudent(student_id);
//     res.json({ message: "Student deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };



const StudentModel = require("../models/student.model");

// CREATE (Admin only ideally)
exports.createStudent = async (req, res) => {
  try {
    const result = await StudentModel.createStudent(req.body);

    res.status(201).json({
      message: "Student created successfully",
      student_id: result.insertId,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// GET ALL (FILTER BY SCHOOL 🔥)
exports.getAllStudents = async (req, res) => {
  try {
    const school_id = req.school_id; // from school auth

    const students = await StudentModel.getAllStudents(school_id);

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET OWN PROFILE (student only)
exports.getMyProfile = async (req, res) => {
  try {
    const student_id = req.student_id;

    const student = await StudentModel.getStudentById(student_id);

    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const { student_id } = req.params;

    await StudentModel.updateStudent(student_id, req.body);

    res.json({ message: "Student updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    const { student_id } = req.params;

    await StudentModel.deleteStudent(student_id);

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};