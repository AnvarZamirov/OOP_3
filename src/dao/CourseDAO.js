class CourseDAO {
  constructor(db) {
    this.db = db;
  }

  create(course) {
    const stmt = this.db.prepare(
      "INSERT INTO courses (title, code, credits) VALUES (?, ?, ?)"
    );
    const result = stmt.run(course.title, course.code, course.credits);
    return this.getById(result.lastInsertRowid);
  }

  getAll() {
    return this.db.prepare("SELECT * FROM courses ORDER BY id DESC").all();
  }

  getById(id) {
    return this.db.prepare("SELECT * FROM courses WHERE id = ?").get(id);
  }

  update(id, course) {
    this.db
      .prepare("UPDATE courses SET title = ?, code = ?, credits = ? WHERE id = ?")
      .run(course.title, course.code, course.credits, id);
    return this.getById(id);
  }

  delete(id) {
    return this.db.prepare("DELETE FROM courses WHERE id = ?").run(id);
  }
}

module.exports = CourseDAO;
