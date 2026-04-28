const Enrollment = require("../models/Enrollment");

function createEnrollmentController(enrollmentDAO, studentDAO, courseDAO) {
  return {
    list(req, res) {
      const enrollments = enrollmentDAO.getAllDetailed();
      const students = studentDAO.getAll();
      const courses = courseDAO.getAll();
      res.render("enrollments/index", {
        title: "Enrollments",
        enrollments,
        students,
        courses,
        error: req.query.error || "",
        success: req.query.success || ""
      });
    },
    create(req, res) {
      try {
        const enrollment = new Enrollment(req.body);
        enrollment.validate();
        enrollmentDAO.create(enrollment);
        res.redirect("/enrollments?success=Enrollment created successfully");
      } catch (error) {
        res.redirect(`/enrollments?error=${encodeURIComponent(error.message)}`);
      }
    },
    update(req, res) {
      try {
        const enrollment = new Enrollment(req.body);
        enrollment.validate();
        enrollmentDAO.update(Number(req.params.id), enrollment);
        res.redirect("/enrollments?success=Enrollment updated successfully");
      } catch (error) {
        res.redirect(`/enrollments?error=${encodeURIComponent(error.message)}`);
      }
    },
    delete(req, res) {
      enrollmentDAO.delete(Number(req.params.id));
      res.redirect("/enrollments?success=Enrollment deleted successfully");
    }
  };
}

module.exports = createEnrollmentController;
