class Course {
  constructor({ id = null, title, code, credits, created_at = null }) {
    this.id = id;
    this.title = title;
    this.code = code;
    this.credits = Number(credits);
    this.created_at = created_at;
  }

  validate() {
    if (!this.title || this.title.trim().length < 3) {
      throw new Error("Course title must contain at least 3 characters.");
    }
    if (!this.code || this.code.trim().length < 4) {
      throw new Error("Course code must contain at least 4 characters.");
    }
    if (!Number.isInteger(this.credits) || this.credits < 1 || this.credits > 6) {
      throw new Error("Course credits must be an integer from 1 to 6.");
    }
  }
}

module.exports = Course;
