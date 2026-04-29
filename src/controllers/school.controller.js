const School = require("../models/school.model");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

// CREATE SCHOOL
exports.createSchool = async (req, res) => {
  try {
    const result = await School.create(req.body);

    res.status(201).json({
      success: true,
      message: "School created successfully",
      school_id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create school",
      error: error.message,
    });
  }
};

// GET ALL SCHOOLS
exports.getAllSchools = async (req, res) => {
  try {
    const schools = await School.getAll();

    res.status(200).json({
      success: true,
      data: schools,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch schools",
      error: error.message,
    });
  }
};

// GET SCHOOL BY ID
exports.getSchoolById = async (req, res) => {
  try {
    const { id } = req.params;
    const school = await School.getById(id);

    if (school.length === 0) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    res.status(200).json({
      success: true,
      data: school[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch school",
      error: error.message,
    });
  }
};

// UPDATE SCHOOL
exports.updateSchool = async (req, res) => {
  try {
    const { id } = req.params;
    await School.update(id, req.body);

    res.status(200).json({
      success: true,
      message: "School updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update school",
      error: error.message,
    });
  }
};

// DELETE SCHOOL
exports.deleteSchool = async (req, res) => {
  try {
    const { id } = req.params;
    await School.delete(id);

    res.status(200).json({
      success: true,
      message: "School deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete school",
      error: error.message,
    });
  }
};



// SCHOOL LOGIN (EMAIL + CODE) ------
exports.loginSchool = async (req, res) => {
  try {
    const { school_email, school_code } = req.body;

    if (!school_email || !school_code) {
      return res.status(400).json({
        success: false,
        message: "School email and code required",
      });
    }

    // 1️⃣ Check school exists using email + code
    const school = await School.getByEmailAndCode(
      school_email,
      school_code
    );

    if (!school) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or school code",
      });
    }

    // 2️⃣ JWT token (logic same)
    const token = jwt.sign(
      {
        school_id: school.school_id,
        school_code: school.school_code,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};
// GET MY SCHOOL DETAILS after login 
exports.getMySchoolDetails = async (req, res) => {
  try {
    const school_id = req.school_id; // JWT se aa raha hai

    if (!school_id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - Token missing"
      });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM school_table WHERE school_id = ?",
      [school_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "School not found"
      });
    }

    res.status(200).json({
      success: true,
      data: rows[0]
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch school details",
      error: error.message
    });
  }
};


