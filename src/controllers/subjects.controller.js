const Subject = require("../models/subjects.model");

// CREATE
exports.createSubject = async (req, res) => {
  try {
    const { class_id, subject_name } = req.body;
    const school_id = req.school_id;

    // validation
    if (!class_id || !subject_name) {
      return res.status(400).json({
        success: false,
        message: "class_id and subject_name required"
      });
    }

    // check class belongs to school
    const classCheck = await Subject.checkClassOwnership(class_id, school_id);

    if (classCheck.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Invalid class"
      });
    }

    const result = await Subject.create({ class_id, subject_name });

    res.status(201).json({
      success: true,
      message: "Subject created",
      subject_id: result.insertId
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET ALL (ADMIN)
exports.getAllSubjects = async (req, res) => {
  try {
    const data = await Subject.getAll();

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET BY ID
exports.getSubjectById = async (req, res) => {
  try {
    const subject_id = req.params.id;
    const school_id = req.school_id;

    const check = await Subject.checkSubjectOwnership(subject_id, school_id);

    if (check.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed"
      });
    }

    res.json({
      success: true,
      data: check[0]
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET BY CLASS
exports.getSubjectsByClass = async (req, res) => {
  try {
    const class_id = req.params.class_id;
    const school_id = req.school_id;

    const classCheck = await Subject.checkClassOwnership(class_id, school_id);

    if (classCheck.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed"
      });
    }

    const data = await Subject.getByClassId(class_id);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// UPDATE
exports.updateSubject = async (req, res) => {
  try {
    const subject_id = req.params.id;
    const { class_id, subject_name } = req.body;
    const school_id = req.school_id;

    if (!class_id || !subject_name) {
      return res.status(400).json({
        success: false,
        message: "class_id and subject_name required"
      });
    }

    // check class
    const classCheck = await Subject.checkClassOwnership(class_id, school_id);

    if (classCheck.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Invalid class"
      });
    }

    // check subject
    const subjectCheck = await Subject.checkSubjectOwnership(subject_id, school_id);

    if (subjectCheck.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed"
      });
    }

    await Subject.update(subject_id, { class_id, subject_name });

    res.json({
      success: true,
      message: "Subject updated"
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// DELETE
exports.deleteSubject = async (req, res) => {
  try {
    const subject_id = req.params.id;
    const school_id = req.school_id;

    const check = await Subject.checkSubjectOwnership(subject_id, school_id);

    if (check.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed"
      });
    }

    await Subject.delete(subject_id);

    res.json({
      success: true,
      message: "Subject deleted"
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};