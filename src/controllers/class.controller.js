// const ClassModel = require("../models/class.model");

// // CREATE CLASS
// exports.createClass = async (req, res) => {
//   try {
//     const school_id = req.school_id;

//     const result = await ClassModel.createClass({
//       school_id,
//       class_name: req.body.class_name
//     });

//     res.json({
//       message: "Class created",
//       class_id: result.insertId
//     });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // GET CLASSES (ONLY MY SCHOOL)
// exports.getClassesBySchool = async (req, res) => {
//   try {
//     const school_id = req.school_id;

//     const rows = await ClassModel.getClassesBySchool(school_id);

//     res.json(rows);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // UPDATE CLASS (SECURE)
// exports.updateClass = async (req, res) => {
//   try {
//     const { class_id } = req.params;
//     const school_id = req.school_id;

//     const result = await ClassModel.updateClass(
//       class_id,
//       school_id,
//       req.body
//     );

//     if (result.affectedRows === 0) {
//       return res.status(403).json({ message: "Not allowed or class not found" });
//     }

//     res.json({ message: "Class updated" });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // DELETE CLASS (SECURE)
// exports.deleteClass = async (req, res) => {
//   try {
//     const { class_id } = req.params;
//     const school_id = req.school_id;

//     const result = await ClassModel.deleteClass(class_id, school_id);

//     if (result.affectedRows === 0) {
//       return res.status(403).json({ message: "Not allowed or class not found" });
//     }

//     res.json({ message: "Class deleted" });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };



const ClassModel = require("../models/class.model");

// CREATE CLASS
exports.createClass = async (req, res) => {
  try {
    const school_id = req.school_id;

    // ✅ Validation
    if (!req.body.class_name) {
      return res.status(400).json({
        success: false,
        message: "Class name required"
      });
    }

    const result = await ClassModel.createClass({
      school_id,
      class_name: req.body.class_name
    });

    res.status(201).json({
      success: true,
      message: "Class created",
      class_id: result.insertId
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// GET CLASSES (ONLY MY SCHOOL)
exports.getClassesBySchool = async (req, res) => {
  try {
    const school_id = req.school_id;

    const rows = await ClassModel.getClassesBySchool(school_id);

    res.json({
      success: true,
      data: rows
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// UPDATE CLASS (SECURE)
exports.updateClass = async (req, res) => {
  try {
    const { class_id } = req.params;
    const school_id = req.school_id;

    if (!req.body.class_name) {
      return res.status(400).json({
        success: false,
        message: "Class name required"
      });
    }

    const result = await ClassModel.updateClass(
      class_id,
      school_id,
      req.body
    );

    if (result.affectedRows === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed or class not found"
      });
    }

    res.json({
      success: true,
      message: "Class updated"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// DELETE CLASS (SECURE)
exports.deleteClass = async (req, res) => {
  try {
    const { class_id } = req.params;
    const school_id = req.school_id;

    const result = await ClassModel.deleteClass(class_id, school_id);

    if (result.affectedRows === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed or class not found"
      });
    }

    res.json({
      success: true,
      message: "Class deleted"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};