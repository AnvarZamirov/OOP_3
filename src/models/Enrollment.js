class Enrollment {
  constructor({
    id = null,
    student_id,
    course_id,
    semester,
    grade = null,
    created_at = null
  }) {
    this.id = id;
    this.student_id = Number(student_id);
    this.course_id = Number(course_id);
    this.semester = semester;
    this.grade = grade === "" || grade === null || grade === undefined ? null : Number(grade);
    this.created_at = created_at;
  }

  validate() {
    if (!Number.isInteger(this.student_id) || this.student_id <= 0) {
      throw new Error("Student must be selected.");
    }
    if (!Number.isInteger(this.course_id) || this.course_id <= 0) {
      throw new Error("Course must be selected.");
    }
    if (!this.semester || this.semester.trim().length < 4) {
      throw new Error("Semester is required.");
    }
    if (this.grade !== null && (Number.isNaN(this.grade) || this.grade < 0 || this.grade > 100)) {
      throw new Error("Grade must be between 0 and 100.");
    }
  }
}

module.exports = Enrollment;
