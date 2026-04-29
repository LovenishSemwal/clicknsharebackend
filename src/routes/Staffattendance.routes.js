// const express = require("express");
// const router = express.Router({ mergeParams: true });

// const {
//     markSingleAttendance,
//     markBulkAttendance,
//     getByDate,
//     getDailySummary,
//     getStaffReport,
//     getMonthlyAttendanceReport,
//     getSingleRecord,
//     deleteRecord
// } = require("../controllers/staffAttendance.controller");

// // Base: /api/staff-attendance/:school_id

// // ── Summary & Stats ──────────────────────────────────────────────────────────
// // GET  /api/staff-attendance/:school_id/summary        → aaj ka summary (Total, Present, Absent, Leave)
// // GET  /api/staff-attendance/:school_id/summary?date=YYYY-MM-DD
// router.get("/:school_id/summary", getDailySummary);

// // ── Daily Attendance List ────────────────────────────────────────────────────
// // GET  /api/staff-attendance/:school_id/daily?date=YYYY-MM-DD
// // GET  /api/staff-attendance/:school_id/daily?date=YYYY-MM-DD&department=Science
// router.get("/:school_id/daily", getByDate);

// // ── Mark Attendance ──────────────────────────────────────────────────────────
// // POST /api/staff-attendance/:school_id/mark           → single staff mark
// router.post("/:school_id/mark", markSingleAttendance);

// // POST /api/staff-attendance/:school_id/bulk           → Save All button (bulk)
// router.post("/:school_id/bulk", markBulkAttendance);

// // ── Monthly Report ───────────────────────────────────────────────────────────
// // GET  /api/staff-attendance/:school_id/monthly?year=2026&month=3
// router.get("/:school_id/monthly", getMonthlyAttendanceReport);

// // ── Per Staff Report ─────────────────────────────────────────────────────────
// // GET  /api/staff-attendance/:school_id/staff/:staff_id?from_date=YYYY-MM-DD&to_date=YYYY-MM-DD
// router.get("/:school_id/staff/:staff_id", getStaffReport);

// // ── Single Record ─────────────────────────────────────────────────────────────
// // GET    /api/staff-attendance/:school_id/record/:attendance_id
// // DELETE /api/staff-attendance/:school_id/record/:attendance_id
// router.get("/:school_id/record/:attendance_id", getSingleRecord);
// router.delete("/:school_id/record/:attendance_id", deleteRecord);

// module.exports = router;




const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const {
    markSingleAttendance,
    markBulkAttendance,
    getByDate,
    getDailySummary,
    getStaffReport,
    getMonthlyAttendanceReport,
    getSingleRecord,
    deleteRecord
} = require("../controllers/staffAttendance.controller");

//  ALL ROUTES 
router.use(authMiddleware);

// Summary
router.get("/summary", getDailySummary);

// Daily attendance
router.get("/daily", getByDate);

// Mark attendance
router.post("/mark", markSingleAttendance);
router.post("/bulk", markBulkAttendance);

// Reports
router.get("/monthly", getMonthlyAttendanceReport);
router.get("/staff/:staff_id", getStaffReport);

// Single record
router.get("/record/:attendance_id", getSingleRecord);

// DELETE (POST based)
router.post("/delete/:attendance_id", deleteRecord);

module.exports = router;