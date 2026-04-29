// const Staff = require("../models/staff.model");

// exports.createStaff = async (req, res) => {
//   try {

//     const result = await Staff.createStaff(req.body);

//     res.status(201).json({
//       message: "Staff created successfully",
//       staff_id: result.insertId
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Failed to create staff" });
//   }
// };


// exports.getAllStaff = async (req, res) => {
//   try {

//     const staff = await Staff.getAllStaff();

//     res.json(staff);

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Failed to fetch staff" });
//   }
// };


// exports.getStaffById = async (req, res) => {
//   try {

//     const { id } = req.params;

//     const staff = await Staff.getStaffById(id);

//     if (!staff) {
//       return res.status(404).json({ message: "Staff not found" });
//     }

//     res.json(staff);

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Failed to fetch staff" });
//   }
// };


// exports.updateStaff = async (req, res) => {
//   try {

//     const { id } = req.params;

//     await Staff.updateStaff(id, req.body);

//     res.json({
//       message: "Staff updated successfully"
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Failed to update staff" });
//   }
// };


// exports.deleteStaff = async (req, res) => {
//   try {

//     const { id } = req.params;

//     await Staff.deleteStaff(id);

//     res.json({
//       message: "Staff deleted successfully"
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Failed to delete staff" });
//   }
// };


// exports.getRoles = async (req, res) => {
//   try {

//     const roles = [
//       "Teacher",
//       "Admin",
//       "Accountant",
//       "Principal",
//       "Clerk"
//     ];

//     res.json({
//       roles: roles
//     });

//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch roles" });
//   }
// };




const Staff = require("../models/staff.model");

exports.createStaff = async (req, res) => {
  try {

    const school_id = req.school_id;

    const result = await Staff.createStaff({
      ...req.body,
      school_id
    });

    res.status(201).json({
      message: "Staff created successfully",
      staff_id: result.insertId
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to create staff" });
  }
};


exports.getAllStaff = async (req, res) => {
  try {

    const school_id = req.school_id;

    const staff = await Staff.getAllStaff(school_id);

    res.json(staff);

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch staff" });
  }
};


exports.getStaffById = async (req, res) => {
  try {

    const { id } = req.params;
    const school_id = req.school_id;

    const staff = await Staff.getStaffById(id, school_id);

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    res.json(staff);

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch staff" });
  }
};


exports.updateStaff = async (req, res) => {
  try {

    const { id } = req.params;
    const school_id = req.school_id;

    await Staff.updateStaff(id, school_id, req.body);

    res.json({
      message: "Staff updated successfully"
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to update staff" });
  }
};


exports.deleteStaff = async (req, res) => {
  try {

    const { id } = req.params;
    const school_id = req.school_id;

    await Staff.deleteStaff(id, school_id);

    res.json({
      message: "Staff deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to delete staff" });
  }
};


exports.getRoles = async (req, res) => {
  try {

    const roles = [
      "Teacher",
      "Admin",
      "Accountant",
      "Principal",
      "Clerk"
    ];

    res.json({ roles });

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch roles" });
  }
};