// const {
//     markAttendance,
//     bulkMarkAttendance,
//     getAttendanceByDate,
//     getTodaySummary,
//     getStaffAttendanceReport,
//     getMonthlyReport,
//     getAttendanceById,
//     deleteAttendance
// } = require("../models/staffAttendance.model");

// // ─── Mark Single Attendance ───────────────────────────────────────────────────
// const markSingleAttendance = async (req, res) => {
//     try {
//         const { staff_id, attendance_date, status, check_in, check_out, remarks } = req.body;
//         const { school_id } = req.params;

//         if (!staff_id || !attendance_date || !status) {
//             return res.status(400).json({ success: false, message: "staff_id, attendance_date aur status required hain" });
//         }

//         const validStatuses = ['Present', 'Absent', 'Leave', 'Half Day'];
//         if (!validStatuses.includes(status)) {
//             return res.status(400).json({ success: false, message: `Status sirf in mein se hona chahiye: ${validStatuses.join(', ')}` });
//         }

//         await markAttendance(staff_id, school_id, attendance_date, status, check_in, check_out, remarks);

//         res.status(200).json({ success: true, message: "Attendance mark ho gayi" });
//     } catch (err) {
//         console.error("markSingleAttendance error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Bulk Mark Attendance (Save All) ─────────────────────────────────────────
// const markBulkAttendance = async (req, res) => {
//     try {
//         const { school_id } = req.params;
//         const { records } = req.body;

//         if (!Array.isArray(records) || records.length === 0) {
//             return res.status(400).json({ success: false, message: "Records array required hai" });
//         }

//         const validStatuses = ['Present', 'Absent', 'Leave', 'Half Day'];

//         for (const r of records) {
//             if (!r.staff_id || !r.attendance_date || !r.status) {
//                 return res.status(400).json({ success: false, message: "Har record mein staff_id, attendance_date aur status hona chahiye" });
//             }
//             if (!validStatuses.includes(r.status)) {
//                 return res.status(400).json({ success: false, message: `Invalid status: ${r.status}` });
//             }
//             r.school_id = school_id;
//         }

//         const result = await bulkMarkAttendance(records);

//         res.status(200).json({
//             success: true,
//             message: `${result.affectedRows} records save ho gaye`,
//             affected: result.affectedRows
//         });
//     } catch (err) {
//         console.error("markBulkAttendance error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Get Attendance By Date (with optional dept filter) ───────────────────────
// const getByDate = async (req, res) => {
//     try {
//         const { school_id } = req.params;
//         const { date, department } = req.query;

//         if (!date) {
//             return res.status(400).json({ success: false, message: "Date query param required hai (?date=YYYY-MM-DD)" });
//         }

//         const records = await getAttendanceByDate(school_id, date, department || null);

//         res.status(200).json({ success: true, date, records });
//     } catch (err) {
//         console.error("getByDate error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Get Today's Summary Stats ────────────────────────────────────────────────
// const getDailySummary = async (req, res) => {
//     try {
//         const { school_id } = req.params;
//         const { date } = req.query;

//         const attendanceDate = date || new Date().toISOString().split('T')[0];

//         const summary = await getTodaySummary(school_id, attendanceDate);

//         const totalStaff = summary.total_staff || 0;
//         const present = summary.present || 0;
//         const absent = summary.absent || 0;
//         const onLeave = summary.on_leave || 0;
//         const halfDay = summary.half_day || 0;

//         const attendancePercent = totalStaff > 0
//             ? ((present / totalStaff) * 100).toFixed(1)
//             : "0.0";

//         const absentPercent = totalStaff > 0
//             ? ((absent / totalStaff) * 100).toFixed(1)
//             : "0.0";

//         res.status(200).json({
//             success: true,
//             date: attendanceDate,
//             summary: {
//                 total_staff: totalStaff,
//                 present,
//                 absent,
//                 on_leave: onLeave,
//                 half_day: halfDay,
//                 attendance_percent: attendancePercent,
//                 absent_percent: absentPercent
//             }
//         });
//     } catch (err) {
//         console.error("getDailySummary error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Get Staff Attendance Report (Date Range) ─────────────────────────────────
// const getStaffReport = async (req, res) => {
//     try {
//         const { school_id, staff_id } = req.params;
//         const { from_date, to_date } = req.query;

//         if (!from_date || !to_date) {
//             return res.status(400).json({ success: false, message: "from_date aur to_date required hain" });
//         }

//         const records = await getStaffAttendanceReport(staff_id, school_id, from_date, to_date);

//         res.status(200).json({ success: true, staff_id, from_date, to_date, records });
//     } catch (err) {
//         console.error("getStaffReport error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Get Monthly Report (Whole School) ───────────────────────────────────────
// const getMonthlyAttendanceReport = async (req, res) => {
//     try {
//         const { school_id } = req.params;
//         const { year, month } = req.query;

//         if (!year || !month) {
//             return res.status(400).json({ success: false, message: "year aur month query params required hain" });
//         }

//         const records = await getMonthlyReport(school_id, year, month);

//         res.status(200).json({ success: true, year, month, records });
//     } catch (err) {
//         console.error("getMonthlyAttendanceReport error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Get Single Attendance Record ────────────────────────────────────────────
// const getSingleRecord = async (req, res) => {
//     try {
//         const { school_id, attendance_id } = req.params;

//         const record = await getAttendanceById(attendance_id, school_id);
//         if (!record) {
//             return res.status(404).json({ success: false, message: "Attendance record nahi mila" });
//         }

//         res.status(200).json({ success: true, record });
//     } catch (err) {
//         console.error("getSingleRecord error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// // ─── Delete Attendance Record ─────────────────────────────────────────────────
// const deleteRecord = async (req, res) => {
//     try {
//         const { school_id, attendance_id } = req.params;

//         const result = await deleteAttendance(attendance_id, school_id);
//         if (result.affectedRows === 0) {
//             return res.status(404).json({ success: false, message: "Record nahi mila ya delete nahi hua" });
//         }

//         res.status(200).json({ success: true, message: "Attendance record delete ho gaya" });
//     } catch (err) {
//         console.error("deleteRecord error:", err);
//         res.status(500).json({ success: false, message: "Server error", error: err.message });
//     }
// };

// module.exports = {
//     markSingleAttendance,
//     markBulkAttendance,
//     getByDate,
//     getDailySummary,
//     getStaffReport,
//     getMonthlyAttendanceReport,
//     getSingleRecord,
//     deleteRecord
// };




const {
    markAttendance,
    bulkMarkAttendance,
    getAttendanceByDate,
    getTodaySummary,
    getStaffAttendanceReport,
    getMonthlyReport,
    getAttendanceById,
    deleteAttendance
} = require("../models/staffAttendance.model");

// Single
const markSingleAttendance = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { staff_id, attendance_date, status, check_in, check_out, remarks } = req.body;

        if (!staff_id || !attendance_date || !status) {
            return res.status(400).json({ success: false, message: "Required fields missing" });
        }

        await markAttendance(
            staff_id,
            school_id,
            attendance_date,
            status,
            check_in,
            check_out,
            remarks
        );

        res.json({ success: true, message: "Attendance marked" });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Bulk
const markBulkAttendance = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { records } = req.body;

        if (!Array.isArray(records) || records.length === 0) {
            return res.status(400).json({ success: false, message: "Records required" });
        }

        records.forEach(r => r.school_id = school_id);

        const result = await bulkMarkAttendance(records);

        res.json({ success: true, affected: result.affectedRows });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Daily
const getByDate = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { date, department } = req.query;

        if (!date) {
            return res.status(400).json({ success: false, message: "date required" });
        }

        const records = await getAttendanceByDate(school_id, date, department || null);

        res.json({ success: true, records });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};

// Summary
const getDailySummary = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { date } = req.query;

        const attendanceDate = date || new Date().toISOString().split('T')[0];

        const summary = await getTodaySummary(school_id, attendanceDate);

        res.json({ success: true, summary });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};

// Staff report
const getStaffReport = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { staff_id } = req.params;
        const { from_date, to_date } = req.query;

        if (!from_date || !to_date) {
            return res.status(400).json({ success: false, message: "from_date & to_date required" });
        }

        const records = await getStaffAttendanceReport(staff_id, school_id, from_date, to_date);

        res.json({ success: true, records });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};

// Monthly
const getMonthlyAttendanceReport = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { year, month } = req.query;

        if (!year || !month) {
            return res.status(400).json({ success: false, message: "year & month required" });
        }

        const records = await getMonthlyReport(school_id, year, month);

        res.json({ success: true, records });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};

// Single record
const getSingleRecord = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { attendance_id } = req.params;

        const record = await getAttendanceById(attendance_id, school_id);

        if (!record) {
            return res.status(404).json({ success: false, message: "Not found" });
        }

        res.json({ success: true, record });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};

// Delete
const deleteRecord = async (req, res) => {
    try {
        const school_id = req.school_id;
        const { attendance_id } = req.params;

        const result = await deleteAttendance(attendance_id, school_id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Not found" });
        }

        res.json({ success: true, message: "Deleted" });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};

module.exports = {
    markSingleAttendance,
    markBulkAttendance,
    getByDate,
    getDailySummary,
    getStaffReport,
    getMonthlyAttendanceReport,
    getSingleRecord,
    deleteRecord
};