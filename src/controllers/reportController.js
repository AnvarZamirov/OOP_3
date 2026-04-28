function createReportController(enrollmentDAO) {
  return {
    index(req, res) {
      const reports = enrollmentDAO.reports();
      res.render("reports/index", {
        title: "Database Reports",
        reports
      });
    }
  };
}

module.exports = createReportController;
