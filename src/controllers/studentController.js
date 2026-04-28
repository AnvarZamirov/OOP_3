const Student = require("../models/Student");

function createStudentController(studentDAO) {
  return {
    list(req, res) {
      const students = studentDAO.getAll();
      res.render("students/index", {
        title: "Students",
        students,
        error: req.query.error || "",
        success: req.query.success || ""
      });
    },
    create(req, res) {
      try {
        const student = new Student(req.body);
        student.validate();
        studentDAO.create(student);
        res.redirect("/students?success=Student created successfully");
      } catch (error) {
        res.redirect(`/students?error=${encodeURIComponent(error.message)}`);
      }
    },
    update(req, res) {
      try {
        const student = new Student(req.body);
        student.validate();
        studentDAO.update(Number(req.params.id), student);
        res.redirect("/students?success=Student updated successfully");
      } catch (error) {
        res.redirect(`/students?error=${encodeURIComponent(error.message)}`);
      }
    },
    delete(req, res) {
      studentDAO.delete(Number(req.params.id));
      res.redirect("/students?success=Student deleted successfully");
    }
  };
}

module.exports = createStudentController;
