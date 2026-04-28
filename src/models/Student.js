class Student {
  constructor({ id = null, full_name, email, major, created_at = null }) {
    this.id = id;
    this.full_name = full_name;
    this.email = email;
    this.major = major;
    this.created_at = created_at;
  }

  validate() {
    if (!this.full_name || this.full_name.trim().length < 3) {
      throw new Error("Student name must contain at least 3 characters.");
    }
    if (!this.email || !this.email.includes("@")) {
      throw new Error("Student email is invalid.");
    }
    if (!this.major || this.major.trim().length < 2) {
      throw new Error("Student major must be provided.");
    }
  }
}

module.exports = Student;
