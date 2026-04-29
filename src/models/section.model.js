// const { pool } = require("../config/db");

// const SectionModel = {

// async createSection(data){
// const [result] = await pool.execute(
// "INSERT INTO sections_table (class_id,section_name) VALUES (?,?)",
// [data.class_id,data.section_name]
// );

// return result;
// },

// async getSectionsByClass(class_id){
// const [rows] = await pool.execute(
// "SELECT * FROM sections_table WHERE class_id=?",
// [class_id]
// );

// return rows;
// },

// async updateSection(section_id,data){
// const [result] = await pool.execute(
// "UPDATE sections_table SET section_name=? WHERE section_id=?",
// [data.section_name,section_id]
// );

// return result;
// },

// async deleteSection(section_id){
// const [result] = await pool.execute(
// "DELETE FROM sections_table WHERE section_id=?",
// [section_id]
// );

// return result;
// }

// };

// module.exports = SectionModel;


const { pool } = require("../config/db");

const SectionModel = {

  async createSection(data) {
    const [result] = await pool.execute(
      "INSERT INTO sections_table (class_id, section_name) VALUES (?, ?)",
      [data.class_id, data.section_name]
    );
    return result;
  },

  async getSectionsByClass(class_id) {
    const [rows] = await pool.execute(
      "SELECT * FROM sections_table WHERE class_id=?",
      [class_id]
    );
    return rows;
  },

  async updateSection(section_id, data) {
    const [result] = await pool.execute(
      "UPDATE sections_table SET section_name=? WHERE section_id=?",
      [data.section_name, section_id]
    );
    return result;
  },

  async deleteSection(section_id) {
    const [result] = await pool.execute(
      "DELETE FROM sections_table WHERE section_id=?",
      [section_id]
    );
    return result;
  },

  // 🔥 IMPORTANT SECURITY METHODS

  async verifyClassOwnership(class_id, school_id) {
    const [rows] = await pool.execute(
      "SELECT * FROM classes_table WHERE class_id=? AND school_id=?",
      [class_id, school_id]
    );
    return rows.length > 0;
  },

  async verifySectionOwnership(section_id, school_id) {
    const [rows] = await pool.execute(
      `SELECT s.section_id 
       FROM sections_table s
       JOIN classes_table c ON s.class_id = c.class_id
       WHERE s.section_id=? AND c.school_id=?`,
      [section_id, school_id]
    );
    return rows.length > 0;
  }

};

module.exports = SectionModel;