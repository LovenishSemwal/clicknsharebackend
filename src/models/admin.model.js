const { pool } = require("../config/db");

const Admin = {

  createAdmin: async (full_name, email, password) => {
    const [result] = await pool.execute(
      "INSERT INTO admin_table (full_name, email, password) VALUES (?, ?, ?)",
      [full_name, email, password]
    );
    return result;
  },

  findByEmail: async (email) => {
    const [rows] = await pool.execute(
      "SELECT * FROM admin_table WHERE email = ?",
      [email]
    );
    return rows[0];
  }

};

module.exports = Admin;
