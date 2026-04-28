const test = require("node:test");
const assert = require("node:assert/strict");
const Student = require("../src/models/Student");
const Course = require("../src/models/Course");
const Enrollment = require("../src/models/Enrollment");

test("Student validation passes with valid data", () => {
  const student = new Student({
    full_name: "Alice Johnson",
    email: "alice@example.com",
    major: "Computer Science"
  });
  assert.doesNotThrow(() => student.validate());
});

test("Student validation fails with invalid email", () => {
  const student = new Student({
    full_name: "Alice Johnson",
    email: "alice-example.com",
    major: "Computer Science"
  });
  assert.throws(() => student.validate(), /invalid/);
});

test("Course validation fails for invalid credits", () => {
  const course = new Course({
    title: "Web Engineering",
    code: "CS33",
    credits: 7
  });
  assert.throws(() => course.validate(), /1 to 6/);
});

test("Enrollment validation fails for negative grade", () => {
  const enrollment = new Enrollment({
    student_id: 1,
    course_id: 2,
    semester: "Spring 2026",
    grade: -1
  });
  assert.throws(() => enrollment.validate(), /between 0 and 100/);
});
