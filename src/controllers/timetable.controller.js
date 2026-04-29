const Timetable = require("../models/timetable.model");

// CREATE (BULK + BREAK SUPPORT 🔥)
exports.createTimetable = async (req, res) => {
  try {
    const school_id = req.school_id;

    // handle single + array
    const entries = Array.isArray(req.body) ? req.body : [req.body];

    const results = [];

    for (let item of entries) {

      const {
        class_id,
        section_id,
        subject_id,
        staff_id,
        day_of_week,
        start_time,
        end_time
      } = item;

      const period_type = (item.period_type || "CLASS").toUpperCase();

      // basic validation
      if (!class_id || !section_id || !day_of_week || !start_time || !end_time) {
        return res.status(400).json({
          success: false,
          message: "Required fields missing"
        });
      }

      //  class check
      if ((await Timetable.checkClass(class_id, school_id)).length === 0)
        return res.status(403).json({ success: false, message: "Invalid class" });

      //  section check
      if ((await Timetable.checkSection(section_id, class_id)).length === 0)
        return res.status(403).json({ success: false, message: "Invalid section" });

      //  CLASS PERIOD VALIDATION
      if (period_type === "CLASS") {

        if (!subject_id || !staff_id) {
          return res.status(400).json({
            success: false,
            message: "Subject & staff required for CLASS period"
          });
        }

        if ((await Timetable.checkSubject(subject_id, class_id)).length === 0)
          return res.status(403).json({ success: false, message: "Invalid subject" });

        if ((await Timetable.checkStaff(staff_id, school_id)).length === 0)
          return res.status(403).json({ success: false, message: "Invalid staff" });
      }

      //  SAVE DATA
      const result = await Timetable.create({
        class_id,
        section_id,
        subject_id: period_type === "BREAK" ? null : subject_id,
        staff_id: period_type === "BREAK" ? null : staff_id,
        day_of_week,
        start_time,
        end_time,
        period_type
      });

      results.push(result.insertId);
    }

    res.status(201).json({
      success: true,
      message: "Timetable created",
      ids: results
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};


// GET (UI FORMAT + BREAK SUPPORT 🔥)
exports.getTimetable = async (req, res) => {
  try {
    const { class_id, section_id } = req.params;
    const school_id = req.school_id;

    // check class ownership
    const classCheck = await Timetable.checkClass(class_id, school_id);
    if (classCheck.length === 0) {
      return res.status(403).json({ success: false, message: "Not allowed" });
    }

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

      // 🔥 BREAK vs CLASS
      if (item.period_type === "BREAK") {
        grouped[timeKey][item.day_of_week] = {
          type: "BREAK",
          label: "Lunch Break"
        };
      } else {
        grouped[timeKey][item.day_of_week] = {
          subject: item.subject_name,
          teacher: item.staff_name
        };
      }
    });

    res.json({
      success: true,
      data: Object.values(grouped)
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};



// DELETE (same as before)
exports.deleteTimetable = async (req, res) => {
  try {
    const timetable_id = req.params.id;
    const school_id = req.school_id;

    const check = await Timetable.checkOwnership(timetable_id, school_id);

    if (check.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Not allowed"
      });
    }

    await Timetable.delete(timetable_id);

    res.json({
      success: true,
      message: "Deleted"
    });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};