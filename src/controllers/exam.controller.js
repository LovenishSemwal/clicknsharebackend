const Exam = require("../models/exam.model");

// ✅ CREATE
exports.createExam = async (req, res) => {
  try {
    const school_id = req.school_id;

    const {
      exam_name,
      exam_type,
      exam_start_date,
      exam_end_date,
      is_all_classes,
      targets
    } = req.body;

    // 🔥 BASIC VALIDATION
    if (!exam_name || !exam_type || !exam_start_date || !exam_end_date) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing"
      });
    }

    // 🔥 TARGET VALIDATION
    if (!is_all_classes && (!targets || targets.length === 0)) {
      return res.status(400).json({
        success: false,
        message: "Targets required when is_all_classes is false"
      });
    }

    const result = await Exam.createExam({
      ...req.body,
      school_id
    });

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      exam_id: result.exam_id
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


// ✅ GET ALL
exports.getExams = async (req, res) => {
  try {
    const school_id = req.school_id;

    const data = await Exam.getExams(school_id);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


// ✅ GET DETAILS
exports.getExamDetails = async (req, res) => {
  try {
    const exam_id = req.params.id;

    const data = await Exam.getExamDetails(exam_id);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


// ✅ UPDATE
exports.updateExam = async (req, res) => {
  try {
    const exam_id = req.params.id;
    const school_id = req.school_id;

    const {
      exam_name,
      exam_type,
      exam_start_date,
      exam_end_date,
      is_all_classes,
      targets
    } = req.body;

    // 🔥 VALIDATION SAME AS CREATE
    if (!exam_name || !exam_type || !exam_start_date || !exam_end_date) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing"
      });
    }

    if (!is_all_classes && (!targets || targets.length === 0)) {
      return res.status(400).json({
        success: false,
        message: "Targets required when is_all_classes is false"
      });
    }

    await Exam.updateExam(exam_id, {
      ...req.body,
      school_id
    });

    res.json({
      success: true,
      message: "Exam updated successfully"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


// ✅ DELETE
exports.deleteExam = async (req, res) => {
  try {
    const exam_id = req.params.id;

    await Exam.deleteExam(exam_id);

    res.json({
      success: true,
      message: "Exam deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


exports.getExamSchedule = async (req, res) => {
  try {
    const exam_id = req.params.exam_id;

    const data = await Exam.getExamSchedule(exam_id);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};