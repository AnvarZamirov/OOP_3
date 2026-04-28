const Course = require("../models/Course");

function createCourseController(courseDAO) {
  return {
    list(req, res) {
      const courses = courseDAO.getAll();
      res.render("courses/index", {
        title: "Courses",
        courses,
        error: req.query.error || "",
        success: req.query.success || ""
      });
    },
    create(req, res) {
      try {
        const course = new Course(req.body);
        course.validate();
        courseDAO.create(course);
        res.redirect("/courses?success=Course created successfully");
      } catch (error) {
        res.redirect(`/courses?error=${encodeURIComponent(error.message)}`);
      }
    },
    update(req, res) {
      try {
        const course = new Course(req.body);
        course.validate();
        courseDAO.update(Number(req.params.id), course);
        res.redirect("/courses?success=Course updated successfully");
      } catch (error) {
        res.redirect(`/courses?error=${encodeURIComponent(error.message)}`);
      }
    },
    delete(req, res) {
      courseDAO.delete(Number(req.params.id));
      res.redirect("/courses?success=Course deleted successfully");
    }
  };
}

module.exports = createCourseController;
