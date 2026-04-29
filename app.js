// const express = require("express");
// const dotenv = require("dotenv");
// const path = require("path");
// const { checkConnection } = require("./src/config/db");

// dotenv.config();

// const app = express();

// // Middleware
// app.use(express.json({ limit: '100mb' }));
// app.use(express.urlencoded({ extended: true, limit: '100mb' }));


// // Static files (images/videos serve karne ke liye)
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// app.use('/images', express.static('images'));
// app.use(express.static('public'));

// // DB check
// checkConnection();

// // Routes
// const schoolRoutes = require("./src/routes/school.routes");
// app.use("/api/schools", schoolRoutes);

// const studentRoutes = require("./src/routes/student.routes");
// app.use("/api/students", studentRoutes);

// const studentLoginRoutes = require("./src/routes/studentLogin.routes");
// app.use("/api/student-login", studentLoginRoutes);

// const archiveRoutes = require("./src/routes/schoolArchive.routes");
// app.use("/api/archive", archiveRoutes);

// const faceRoutes = require('./src/routes/face.routes');
// app.use('/api/face', faceRoutes);

// const galleryRoutes = require('./src/routes/studentGallery.routes');
// app.use('/api/gallery', galleryRoutes);



// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//     console.log(` Server running on port ${PORT}`);
//     console.log(` Face search: POST http://localhost:${PORT}/api/face/search`);
// });



const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const { checkConnection } = require("./src/config/db");

dotenv.config();

const app = express();

// Middleware
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/images', express.static('images'));
app.use(express.static('public'));

// DB check
checkConnection();

// Routes
const schoolRoutes = require("./src/routes/school.routes");
app.use("/api/schools", schoolRoutes);

const studentRoutes = require("./src/routes/student.routes");
app.use("/api/students", studentRoutes);

const studentLoginRoutes = require("./src/routes/studentLogin.routes");
app.use("/api/student-login", studentLoginRoutes);

const archiveRoutes = require("./src/routes/schoolArchive.routes");
app.use("/api/archive", archiveRoutes);

const faceRoutes = require('./src/routes/face.routes');
app.use('/api/face', faceRoutes);

const galleryRoutes = require('./src/routes/studentGallery.routes');
app.use('/api/gallery', galleryRoutes);

const statusRoutes = require('./src/routes/status.routes');
app.use('/api/status', statusRoutes);

const classRoutes = require("./src/routes/classes.routes");
app.use("/api/classes",classRoutes);

const sectionRoutes = require("./src/routes/sections.routes");
app.use("/api/sections",sectionRoutes);

const subjectRoutes = require("./src/routes/subjects.routes");
app.use("/api/subjects", subjectRoutes);

const timetableRoutes = require("./src/routes/timetable.routes");
app.use("/api/timetable", timetableRoutes);

const studentTimetableRoutes = require("./src/routes/studentTimetable.routes");
app.use("/api/studentTimetable", studentTimetableRoutes)

const examRoutes = require("./src/routes/exam.routes");
app.use("/api/exams", examRoutes);

const resultRoutes = require("./src/routes/result.routes");
app.use("/api/results", resultRoutes)

const homeworkRoutes = require("./src/routes/homework.routes");
app.use("/api/homework", homeworkRoutes)

const staffRoutes = require("./src/routes/staff.routes");
app.use("/api/staff", staffRoutes);

const staffAttendanceRoutes = require("./src/routes/Staffattendance.routes");
app.use("/api/staff-attendance", staffAttendanceRoutes)

const staffPayrollRoutes = require("./src/routes/staffPayroll.routes");
app.use("/api/staff-payroll", staffPayrollRoutes);

const adminRoutes = require("./src/routes/admin.routes");
app.use("/api/admin", adminRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(' Unhandled error:', err);
    res.status(500).json({ 
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
    console.log(` Face API: http://localhost:${PORT}/api/face`);
    console.log(` Stats: http://localhost:${PORT}/api/status/stats`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log(' SIGTERM received, shutting down gracefully...');
    process.exit(0);
});