const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { pool } = require("../config/db");

// sanitize folder / file names
const sanitize = (name) =>
  name.replace(/[^a-zA-Z0-9]/g, "_");

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      const { school_id, event_name } = req.body;

      if (!school_id || !event_name) {
        return cb(new Error("school_id and event_name required"));
      }

      // get school name from DB
      const [rows] = await pool.execute(
        "SELECT school_name FROM school_table WHERE school_id = ?",
        [school_id]
      );

      if (!rows.length) {
        return cb(new Error("School not found"));
      }

      const schoolName = sanitize(rows[0].school_name);
      const eventName = sanitize(event_name);

      // create directory
      const dir = path.join(
        "uploads",
        "schools",
        schoolName,
        "events",
        eventName
      );

      fs.mkdirSync(dir, { recursive: true });

      cb(null, dir);
    } catch (err) {
      cb(err);
    }
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);

    // sanitize original name (without extension)
    const baseName = sanitize(
      path.basename(file.originalname, ext)
    );

    const fileName = `${Date.now()}_${baseName}${ext}`;

    cb(null, fileName);
  },
});

module.exports = multer({
  storage,
  limits: {
    fileSize: 200 * 1024 * 1024, // 200MB per file (change if needed)
  },
});
