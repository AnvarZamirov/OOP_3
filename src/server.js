const express = require("express");
const path = require("path");
const { db, initDatabase } = require("./config/database");
const StudentDAO = require("./dao/StudentDAO");
const CourseDAO = require("./dao/CourseDAO");
const EnrollmentDAO = require("./dao/EnrollmentDAO");
const createStudentController = require("./controllers/studentController");
const createCourseController = require("./controllers/courseController");
const createEnrollmentController = require("./controllers/enrollmentController");
const createReportController = require("./controllers/reportController");
const createRoutes = require("./routes");

initDatabase();

const studentDAO = new StudentDAO(db);
const courseDAO = new CourseDAO(db);
const enrollmentDAO = new EnrollmentDAO(db);

const controllers = {
  student: createStudentController(studentDAO),
  course: createCourseController(courseDAO),
  enrollment: createEnrollmentController(enrollmentDAO, studentDAO, courseDAO),
  report: createReportController(enrollmentDAO)
};

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));
app.use(createRoutes(controllers));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
