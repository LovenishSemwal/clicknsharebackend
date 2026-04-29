const Admin = require("../models/admin.model");


// ================= REGISTER =================
exports.register = async (req, res) => {
  try {
    console.log("Incoming Register Data:", req.body);

    const { full_name, email, password } = req.body;

    // Validation
    if (!full_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Check existing admin
    const existingAdmin = await Admin.findByEmail(email);

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    // Save admin (Direct password save)
    await Admin.createAdmin(full_name, email, password);

    return res.status(201).json({
      success: true,
      message: "Admin registered successfully"
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};


// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    console.log("Incoming Login Data:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    const admin = await Admin.findByEmail(email);

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Direct password compare (No bcrypt)
    if (password !== admin.password) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      admin: {
        id: admin.id,
        full_name: admin.full_name,
        email: admin.email
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
