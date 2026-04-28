class StudentDAO {
  constructor(db) {
    this.db = db;
  }

  create(student) {
    const stmt = this.db.prepare(
      "INSERT INTO students (full_name, email, major) VALUES (?, ?, ?)"
    );
    const result = stmt.run(student.full_name, student.email, student.major);
    return this.getById(result.lastInsertRowid);
  }

  getAll() {
    return this.db.prepare("SELECT * FROM students ORDER BY id DESC").all();
  }

  getById(id) {
    return this.db.prepare("SELECT * FROM students WHERE id = ?").get(id);
  }

  update(id, student) {
    const stmt = this.db.prepare(
      "UPDATE students SET full_name = ?, email = ?, major = ? WHERE id = ?"
    );
    stmt.run(student.full_name, student.email, student.major, id);
    return this.getById(id);
  }

  delete(id) {
    return this.db.prepare("DELETE FROM students WHERE id = ?").run(id);
  }
}

module.exports = StudentDAO;
