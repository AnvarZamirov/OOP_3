class EnrollmentDAO {
  constructor(db) {
    this.db = db;
  }

  create(enrollment) {
    const stmt = this.db.prepare(
      "INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (?, ?, ?, ?)"
    );
    const result = stmt.run(
      enrollment.student_id,
      enrollment.course_id,
      enrollment.semester,
      enrollment.grade
    );
    return this.getById(result.lastInsertRowid);
  }

  getAllDetailed() {
    return this.db
      .prepare(
        `SELECT e.*, s.full_name AS student_name, c.title AS course_title, c.code AS course_code
         FROM enrollments e
         JOIN students s ON s.id = e.student_id
         JOIN courses c ON c.id = e.course_id
         ORDER BY e.id DESC`
      )
      .all();
  }

  getById(id) {
    return this.db.prepare("SELECT * FROM enrollments WHERE id = ?").get(id);
  }

  update(id, enrollment) {
    this.db
      .prepare(
        "UPDATE enrollments SET student_id = ?, course_id = ?, semester = ?, grade = ? WHERE id = ?"
      )
      .run(
        enrollment.student_id,
        enrollment.course_id,
        enrollment.semester,
        enrollment.grade,
        id
      );
    return this.getById(id);
  }

  delete(id) {
    return this.db.prepare("DELETE FROM enrollments WHERE id = ?").run(id);
  }

  reports() {
    return {
      studentsPerMajor: this.db
        .prepare(
          `SELECT major, COUNT(*) AS total_students
           FROM students
           GROUP BY major
           ORDER BY total_students DESC, major ASC`
        )
        .all(),
      coursesByEnrollment: this.db
        .prepare(
          `SELECT c.code, c.title, COUNT(e.id) AS total_enrollments
           FROM courses c
           LEFT JOIN enrollments e ON e.course_id = c.id
           GROUP BY c.id
           ORDER BY total_enrollments DESC, c.code ASC`
        )
        .all(),
      averageGradePerCourse: this.db
        .prepare(
          `SELECT c.code, c.title, ROUND(AVG(e.grade), 2) AS avg_grade
           FROM courses c
           JOIN enrollments e ON e.course_id = c.id
           WHERE e.grade IS NOT NULL
           GROUP BY c.id
           ORDER BY avg_grade DESC`
        )
        .all(),
      semesterSummary: this.db
        .prepare(
          `SELECT semester, COUNT(*) AS total_enrollments, ROUND(AVG(grade), 2) AS avg_grade
           FROM enrollments
           GROUP BY semester
           ORDER BY semester ASC`
        )
        .all(),
      studentsAtRisk: this.db
        .prepare(
          `SELECT s.full_name, s.email, ROUND(AVG(e.grade), 2) AS avg_grade
           FROM students s
           JOIN enrollments e ON e.student_id = s.id
           WHERE e.grade IS NOT NULL
           GROUP BY s.id
           HAVING AVG(e.grade) < 60
           ORDER BY avg_grade ASC`
        )
        .all()
    };
  }
}

module.exports = EnrollmentDAO;
