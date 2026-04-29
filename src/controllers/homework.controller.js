const HomeworkModel = require("../models/homework.model");
const path = require("path");

// ✅ CREATE HOMEWORK (PDF upload + FIXED URL)
exports.createHomework = async (req, res) => {
  try {
    const school_id = req.school_id;

    // 🔥 File URL fix (IMPORTANT)
    let file_url = null;

    if (req.file) {
      const relativePath = path
        .relative(path.join(__dirname, "../../"), req.file.path)
        .replace(/\\/g, "/"); // Windows fix

      file_url = `${req.protocol}://${req.get("host")}/${relativePath}`;
    }

    // 🔥 Safe data (no undefined)
    const data = {
      school_id,
      class_id: req.body.class_id || null,
      section_id: req.body.section_id || null,
      subject_id: req.body.subject_id || null,
      staff_id: req.body.staff_id || null,
      title: req.body.title || null,
      description: req.body.description || null,
      assigned_date: req.body.assigned_date || null,
      due_date: req.body.due_date || null,
      file_url
    };

    const result = await HomeworkModel.createHomework(data);

    res.json({
      message: "Homework created",
      homework_id: result.insertId,
      file_url // 👈 debug ke liye helpful
    });

  } catch (error) {
    console.error("CREATE HOMEWORK ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ ADMIN LIST
exports.getHomeworkByClass = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { class_id, section_id } = req.query;

    const data = await HomeworkModel.getHomeworkByClass(
      school_id,
      class_id,
      section_id
    );

    res.json(data);

  } catch (error) {
    console.error("GET HOMEWORK ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ STUDENT HOMEWORK LIST
exports.getMyHomework = async (req, res) => {
  try {
    const student_id = req.student_id;

    const data = await HomeworkModel.getStudentHomework(student_id);

    res.json(data);

  } catch (error) {
    console.error("STUDENT HOMEWORK ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ STUDENT SUBMIT
exports.submitHomework = async (req, res) => {
  try {
    const student_id = req.student_id;

    await HomeworkModel.submitHomework({
      homework_id: req.body.homework_id,
      student_id,
      file_url: req.body.file_url || null
    });

    res.json({ message: "Homework submitted" });

  } catch (error) {
    console.error("SUBMIT ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ ADMIN VIEW SUBMISSIONS
exports.getSubmissions = async (req, res) => {
  try {
    const { homework_id } = req.params;

    const data = await HomeworkModel.getSubmissions(homework_id);

    res.json(data);

  } catch (error) {
    console.error("SUBMISSIONS ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};