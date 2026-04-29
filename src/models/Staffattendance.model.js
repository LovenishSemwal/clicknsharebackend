// const { pool } = require("../config/db");

// // Mark or update single staff attendance
// const markAttendance = async (staff_id, school_id, attendance_date, status, check_in, check_out, remarks) => {
//     const [result] = await pool.query(
//         `INSERT INTO staff_attendance_table 
//             (staff_id, school_id, attendance_date, status, check_in, check_out, remarks)
//          VALUES (?, ?, ?, ?, ?, ?, ?)
//          ON DUPLICATE KEY UPDATE
//             status = VALUES(status),
//             check_in = VALUES(check_in),
//             check_out = VALUES(check_out),
//             remarks = VALUES(remarks)`,
//         [staff_id, school_id, attendance_date, status, check_in || null, check_out || null, remarks || null]
//     );
//     return result;
// };

// // Bulk mark attendance (array of records)
// const bulkMarkAttendance = async (records) => {
//     const values = records.map(r => [
//         r.staff_id, r.school_id, r.attendance_date,
//         r.status, r.check_in || null, r.check_out || null, r.remarks || null
//     ]);

//     const [result] = await pool.query(
//         `INSERT INTO staff_attendance_table 
//             (staff_id, school_id, attendance_date, status, check_in, check_out, remarks)
//          VALUES ?
//          ON DUPLICATE KEY UPDATE
//             status = VALUES(status),
//             check_in = VALUES(check_in),
//             check_out = VALUES(check_out),
//             remarks = VALUES(remarks)`,
//         [values]
//     );
//     return result;
// };

// // Get attendance by date and school (with optional department filter)
// const getAttendanceByDate = async (school_id, attendance_date, department = null) => {
//     let query = `
//         SELECT 
//             sa.attendance_id,
//             sa.staff_id,
//             sa.attendance_date,
//             sa.status,
//             sa.check_in,
//             sa.check_out,
//             sa.remarks,
//             s.first_name,
//             s.last_name,
//             s.employee_id,
//             s.role,
//             s.department
//         FROM staff_attendance_table sa
//         JOIN staff_table s ON sa.staff_id = s.staff_id
//         WHERE sa.school_id = ? AND sa.attendance_date = ?
//     `;
//     const params = [school_id, attendance_date];

//     if (department) {
//         query += ` AND s.department = ?`;
//         params.push(department);
//     }

//     query += ` ORDER BY s.department, s.first_name`;

//     const [rows] = await pool.query(query, params);
//     return rows;
// };

// // Get today's summary stats for a school
// const getTodaySummary = async (school_id, attendance_date) => {
//     const [rows] = await pool.query(
//         `SELECT
//             (SELECT COUNT(*) FROM staff_table WHERE school_id = ?) AS total_staff,
//             COUNT(CASE WHEN sa.status = 'Present' THEN 1 END) AS present,
//             COUNT(CASE WHEN sa.status = 'Absent' THEN 1 END) AS absent,
//             COUNT(CASE WHEN sa.status = 'Leave' THEN 1 END) AS on_leave,
//             COUNT(CASE WHEN sa.status = 'Half Day' THEN 1 END) AS half_day
//          FROM staff_attendance_table sa
//          WHERE sa.school_id = ? AND sa.attendance_date = ?`,
//         [school_id, school_id, attendance_date]
//     );
//     return rows[0];
// };

// // Get attendance report for a staff member (date range)
// const getStaffAttendanceReport = async (staff_id, school_id, from_date, to_date) => {
//     const [rows] = await pool.query(
//         `SELECT 
//             sa.*,
//             s.first_name, s.last_name, s.employee_id, s.role, s.department
//          FROM staff_attendance_table sa
//          JOIN staff_table s ON sa.staff_id = s.staff_id
//          WHERE sa.staff_id = ? AND sa.school_id = ?
//            AND sa.attendance_date BETWEEN ? AND ?
//          ORDER BY sa.attendance_date DESC`,
//         [staff_id, school_id, from_date, to_date]
//     );
//     return rows;
// };

// // Get monthly attendance report for whole school
// const getMonthlyReport = async (school_id, year, month) => {
//     const [rows] = await pool.query(
//         `SELECT 
//             s.staff_id,
//             s.first_name,
//             s.last_name,
//             s.employee_id,
//             s.role,
//             s.department,
//             COUNT(CASE WHEN sa.status = 'Present' THEN 1 END) AS present_days,
//             COUNT(CASE WHEN sa.status = 'Absent' THEN 1 END) AS absent_days,
//             COUNT(CASE WHEN sa.status = 'Leave' THEN 1 END) AS leave_days,
//             COUNT(CASE WHEN sa.status = 'Half Day' THEN 1 END) AS half_days,
//             COUNT(sa.attendance_id) AS total_marked
//          FROM staff_table s
//          LEFT JOIN staff_attendance_table sa 
//             ON s.staff_id = sa.staff_id 
//             AND YEAR(sa.attendance_date) = ? 
//             AND MONTH(sa.attendance_date) = ?
//          WHERE s.school_id = ?
//          GROUP BY s.staff_id
//          ORDER BY s.department, s.first_name`,
//         [year, month, school_id]
//     );
//     return rows;
// };

// // Get single attendance record
// const getAttendanceById = async (attendance_id, school_id) => {
//     const [rows] = await pool.query(
//         `SELECT sa.*, s.first_name, s.last_name, s.employee_id
//          FROM staff_attendance_table sa
//          JOIN staff_table s ON sa.staff_id = s.staff_id
//          WHERE sa.attendance_id = ? AND sa.school_id = ?`,
//         [attendance_id, school_id]
//     );
//     return rows[0];
// };

// // Delete attendance record
// const deleteAttendance = async (attendance_id, school_id) => {
//     const [result] = await pool.query(
//         `DELETE FROM staff_attendance_table WHERE attendance_id = ? AND school_id = ?`,
//         [attendance_id, school_id]
//     );
//     return result;
// };

// module.exports = {
//     markAttendance,
//     bulkMarkAttendance,
//     getAttendanceByDate,
//     getTodaySummary,
//     getStaffAttendanceReport,
//     getMonthlyReport,
//     getAttendanceById,
//     deleteAttendance
// };


const { pool } = require("../config/db");

// Single
const markAttendance = async (staff_id, school_id, attendance_date, status, check_in, check_out, remarks) => {

    //  Security check
    const [staffCheck] = await pool.query(
        "SELECT staff_id FROM staff_table WHERE staff_id = ? AND school_id = ?",
        [staff_id, school_id]
    );

    if (staffCheck.length === 0) {
        throw new Error("Invalid staff for this school");
    }

    const [result] = await pool.query(
        `INSERT INTO staff_attendance_table 
        (staff_id, school_id, attendance_date, status, check_in, check_out, remarks)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        status = VALUES(status),
        check_in = VALUES(check_in),
        check_out = VALUES(check_out),
        remarks = VALUES(remarks)`,
        [staff_id, school_id, attendance_date, status, check_in || null, check_out || null, remarks || null]
    );

    return result;
};

// Bulk
const bulkMarkAttendance = async (records) => {

    const values = records.map(r => [
        r.staff_id,
        r.school_id,
        r.attendance_date,
        r.status,
        r.check_in || null,
        r.check_out || null,
        r.remarks || null
    ]);

    const [result] = await pool.query(
        `INSERT INTO staff_attendance_table 
        (staff_id, school_id, attendance_date, status, check_in, check_out, remarks)
        VALUES ?
        ON DUPLICATE KEY UPDATE
        status = VALUES(status),
        check_in = VALUES(check_in),
        check_out = VALUES(check_out),
        remarks = VALUES(remarks)`,
        [values]
    );

    return result;
};

// Rest same (no change)
const getAttendanceByDate = async (school_id, attendance_date, department = null) => {
    let query = `
        SELECT sa.*, s.first_name, s.last_name, s.employee_id, s.role, s.department
        FROM staff_attendance_table sa
        JOIN staff_table s ON sa.staff_id = s.staff_id
        WHERE sa.school_id = ? AND sa.attendance_date = ?
    `;
    const params = [school_id, attendance_date];

    if (department) {
        query += ` AND s.department = ?`;
        params.push(department);
    }

    const [rows] = await pool.query(query, params);
    return rows;
};

const getTodaySummary = async (school_id, attendance_date) => {
    const [rows] = await pool.query(
        `SELECT
            (SELECT COUNT(*) FROM staff_table WHERE school_id = ?) AS total_staff,

            COUNT(CASE WHEN sa.status = 'Present' THEN 1 END) AS present,
            COUNT(CASE WHEN sa.status = 'Absent' THEN 1 END) AS absent,
            COUNT(CASE WHEN sa.status = 'Leave' THEN 1 END) AS leave_count,
            COUNT(CASE WHEN sa.status = 'Half Day' THEN 1 END) AS half_day,

            COUNT(sa.attendance_id) AS marked

         FROM staff_attendance_table sa
         WHERE sa.school_id = ? AND sa.attendance_date = ?`,
        [school_id, school_id, attendance_date]
    );

    return rows[0];
};

const getStaffAttendanceReport = async (staff_id, school_id, from_date, to_date) => {
    const [rows] = await pool.query(
        `SELECT * FROM staff_attendance_table
         WHERE staff_id = ? AND school_id = ?
         AND attendance_date BETWEEN ? AND ?`,
        [staff_id, school_id, from_date, to_date]
    );
    return rows;
};

const getMonthlyReport = async (school_id, year, month) => {
    const [rows] = await pool.query(
        `SELECT * FROM staff_attendance_table
         WHERE school_id = ?
         AND YEAR(attendance_date) = ?
         AND MONTH(attendance_date) = ?`,
        [school_id, year, month]
    );
    return rows;
};

const getAttendanceById = async (attendance_id, school_id) => {
    const [rows] = await pool.query(
        `SELECT * FROM staff_attendance_table
         WHERE attendance_id = ? AND school_id = ?`,
        [attendance_id, school_id]
    );
    return rows[0];
};

const deleteAttendance = async (attendance_id, school_id) => {
    const [result] = await pool.query(
        `DELETE FROM staff_attendance_table WHERE attendance_id = ? AND school_id = ?`,
        [attendance_id, school_id]
    );
    return result;
};

module.exports = {
    markAttendance,
    bulkMarkAttendance,
    getAttendanceByDate,
    getTodaySummary,
    getStaffAttendanceReport,
    getMonthlyReport,
    getAttendanceById,
    deleteAttendance
};