const express = require("express");

function createRoutes(controllers) {
  const router = express.Router();

  router.get("/", (req, res) => {
    res.render("home", { title: "Campus Course Tracker" });
  });

  router.get("/students", controllers.student.list);
  router.post("/students", controllers.student.create);
  router.post("/students/:id/update", controllers.student.update);
  router.post("/students/:id/delete", controllers.student.delete);

  router.get("/courses", controllers.course.list);
  router.post("/courses", controllers.course.create);
  router.post("/courses/:id/update", controllers.course.update);
  router.post("/courses/:id/delete", controllers.course.delete);

  router.get("/enrollments", controllers.enrollment.list);
  router.post("/enrollments", controllers.enrollment.create);
  router.post("/enrollments/:id/update", controllers.enrollment.update);
  router.post("/enrollments/:id/delete", controllers.enrollment.delete);

  router.get("/reports", controllers.report.index);

  return router;
}

module.exports = createRoutes;
