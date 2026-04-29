// const { pool } = require("../config/db");

// const ClassModel = {

//   async createClass(data) {
//     const [result] = await pool.execute(
//       "INSERT INTO classes_table (school_id, class_name) VALUES (?, ?)",
//       [data.school_id, data.class_name]
//     );
//     return result;
//   },

//   async getClassesBySchool(school_id) {
//     const [rows] = await pool.execute(
//       "SELECT * FROM classes_table WHERE school_id = ?",
//       [school_id]
//     );
//     return rows;
//   },

//   async updateClass(class_id, school_id, data) {
//     const [result] = await pool.execute(
//       "UPDATE classes_table SET class_name=? WHERE class_id=? AND school_id=?",
//       [data.class_name, class_id, school_id]
//     );
//     return result;
//   },

//   async deleteClass(class_id, school_id) {
//     const [result] = await pool.execute(
//       "DELETE FROM classes_table WHERE class_id=? AND school_id=?",
//       [class_id, school_id]
//     );
//     return result;
//   }

// };

// module.exports = ClassModel;


const { pool } = require("../config/db");

const ClassModel = {

  async createClass(data) {
    // ✅ Duplicate check
    const [existing] = await pool.execute(
      "SELECT * FROM classes_table WHERE class_name = ? AND school_id = ?",
      [data.class_name, data.school_id]
    );

    if (existing.length > 0) {
      throw new Error("Class already exists");
    }

    const [result] = await pool.execute(
      "INSERT INTO classes_table (school_id, class_name) VALUES (?, ?)",
      [data.school_id, data.class_name]
    );

    return result;
  },

  async getClassesBySchool(school_id) {
    const [rows] = await pool.execute(
      `SELECT * FROM classes_table 
       WHERE school_id = ?
       ORDER BY class_id DESC`
    , [school_id]);

    return rows;
  },

  async updateClass(class_id, school_id, data) {
    const [result] = await pool.execute(
      "UPDATE classes_table SET class_name=? WHERE class_id=? AND school_id=?",
      [data.class_name, class_id, school_id]
    );
    return result;
  },

  async deleteClass(class_id, school_id) {
    const [result] = await pool.execute(
      "DELETE FROM classes_table WHERE class_id=? AND school_id=?",
      [class_id, school_id]
    );
    return result;
  }

};

module.exports = ClassModel;