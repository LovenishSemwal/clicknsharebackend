const ResultModel = require("../models/result.model");

// CREATE
exports.createResult = async (req, res) => {
  try {
    const result = await ResultModel.createResult(req.body, req.school_id);
    res.json({ message: "Result created", id: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// SUBJECT RESULTS
exports.getMyResults = async (req, res) => {
  try {
    const data = await ResultModel.getMyResults(req.student_id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DASHBOARD
exports.getDashboard = async (req, res) => {
  try {
    const data = await ResultModel.getStudentDashboard(req.student_id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// EXAM RESULT
exports.getExamResult = async (req, res) => {
  try {
    const { exam_id } = req.params;

    const data = await ResultModel.getExamResult(req.student_id, exam_id);
    const rank = await ResultModel.getStudentRank(req.student_id, exam_id);

    res.json({
      ...data,
      rank: rank.rank,
      total_students: rank.total_students
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// REPORT CARDS
exports.getReportCards = async (req, res) => {
  try {
    const data = await ResultModel.getReportCards(req.student_id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// 👨‍💼 ADMIN DASHBOARD STATS
exports.getClassDashboardStats = async (req, res) => {
  try {
    const school_id = req.school_id;
    const { class_id, section_id } = req.query;

    const data = await ResultModel.getClassDashboardStats(
      class_id,
      section_id,
      school_id
    );

    res.json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// 🔥 BULK CREATE
exports.createBulkResults = async (req, res) => {
  try {
    const school_id = req.school_id;

    const { student_id, exam_id, results } = req.body;

    if (!student_id || !exam_id || !results?.length) {
      return res.status(400).json({
        message: "student_id, exam_id and results array required"
      });
    }

    await ResultModel.createBulkResults(
      student_id,
      exam_id,
      results,
      school_id
    );

    res.json({
      message: "Bulk results inserted successfully"
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};