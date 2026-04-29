const Timetable = require("../models/timetable.model");
const { pool } = require("../config/db");

exports.getMyTimetable = async (req, res) => {
  try {
    const student_id = req.student_id;

    const [student] = await pool.execute(
      `SELECT class_id, section_id FROM students_table WHERE student_id = ?`,
      [student_id]
    );

    if (student.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    const { class_id, section_id } = student[0];

    const rows = await Timetable.getByClassSection(class_id, section_id);

    const grouped = {};

    rows.forEach(item => {
      const timeKey = `${item.start_time} - ${item.end_time}`;

      if (!grouped[timeKey]) {
        grouped[timeKey] = {
          time: timeKey,
          Monday: null,
          Tuesday: null,
          Wednesday: null,
          Thursday: null,
          Friday: null,
          Saturday: null
        };
      }

      grouped[timeKey][item.day_of_week] = {
        subject: item.subject_name,
        teacher: item.staff_name
      };
    });

    res.json({
      success: true,
      data: Object.values(grouped)
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};