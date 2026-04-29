// const { pool } = require("../config/db");

// const SchoolArchiveModel = {
//   create: async ({ school_id, event_name, media_type, media_path }) => {
//     const [result] = await pool.execute(
//       `INSERT INTO school_archive
//        (school_id, event_name, media_type, media_path)
//        VALUES (?, ?, ?, ?)`,
//       [school_id, event_name, media_type, media_path]
//     );
//     return result;
//   },

//   getBySchool: async (school_id) => {
//     const [rows] = await pool.execute(
//       `SELECT archive_id, event_name, media_type, media_path
//        FROM school_archive
//        WHERE school_id = ?
//        ORDER BY created_at DESC`,
//       [school_id]
//     );
//     return rows;
//   },

//   getById: async (archive_id) => {
//     const [rows] = await pool.execute(
//       `SELECT * FROM school_archive WHERE archive_id = ?`,
//       [archive_id]
//     );
//     return rows[0];
//   },

//   updateEvent: async (archive_id, event_name) => {
//     return pool.execute(
//       `UPDATE school_archive SET event_name = ? WHERE archive_id = ?`,
//       [event_name, archive_id]
//     );
//   },

//   delete: async (archive_id) => {
//     return pool.execute(
//       `DELETE FROM school_archive WHERE archive_id = ?`,
//       [archive_id]
//     );
//   },
// };

// module.exports = SchoolArchiveModel;




const { pool } = require("../config/db");

const SchoolArchiveModel = {
  create: async ({ school_id, event_name, media_type, media_path }) => {
    const [result] = await pool.execute(
      `INSERT INTO school_archive
       (school_id, event_name, media_type, media_path)
       VALUES (?, ?, ?, ?)`,
      [school_id, event_name, media_type, media_path]
    );
    return result;
  },

  getBySchool: async (school_id) => {
    const [rows] = await pool.execute(
      `SELECT archive_id, event_name, media_type, media_path
       FROM school_archive
       WHERE school_id = ?
       ORDER BY created_at DESC`,
      [school_id]
    );
    return rows;
  },

  getById: async (archive_id) => {
    const [rows] = await pool.execute(
      `SELECT * FROM school_archive WHERE archive_id = ?`,
      [archive_id]
    );
    return rows[0];
  },

  updateEvent: async (archive_id, event_name) => {
    return pool.execute(
      `UPDATE school_archive SET event_name = ? WHERE archive_id = ?`,
      [event_name, archive_id]
    );
  },

  delete: async (archive_id) => {
    return pool.execute(
      `DELETE FROM school_archive WHERE archive_id = ?`,
      [archive_id]
    );
  },
};

module.exports = SchoolArchiveModel;
