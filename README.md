# Campus Course Tracker (MVC Web Project)

## Description
Campus Course Tracker is a web-based academic management system built with MVC architecture.  
It allows teams to manage students, courses, and enrollments, and generate analytical reports from the database.

## Team Members
1. Member 1 - Anvar Zamirov

## Contributors
- Member 1 - Anvar Zamirov


## Roles of Group Members
- Member 1: Backend architecture, Model classes, DAO CRUD logic, database schema.
- Member 2: Controller layer, form validation, message notifications, report queries.
- Member 3: View layer (GUI), responsive design, README, presentation and demo materials.

## Project Requirements List (Key Functionalities)
1. Add new students with validation.
2. Update existing student records.
3. Delete students.
4. Add courses with credits validation.
5. Update and delete courses.
6. Create enrollments connecting students and courses.
7. Update or delete enrollment records.
8. Validate wrong user input and show notification messages.
9. Generate 5 database reports with SQL queries.
10. Responsive user interface for desktop and mobile.
11. MVC separation (Model, View, Controller folders).
12. DAO classes for CRUD operations on all tables.
13. Unit tests for model validation methods.

## Technology Stack
- Backend: Node.js, Express
- Template Engine (View): EJS
- Database: SQLite (`better-sqlite3`)
- Testing: Node.js built-in test runner (`node --test`)

## MVC Mapping
- Model: `src/models/Student.js`, `src/models/Course.js`, `src/models/Enrollment.js`
- View: EJS files in `src/views`
- Controller: `src/controllers/*`
- Routing: `src/routes/index.js`
- DAO/Data access layer: `src/dao/*`

## Database Design
Tables created:
1. `students`
2. `courses`
3. `enrollments`

Relationships:
- One student can have many enrollments.
- One course can have many enrollments.
- `enrollments` is a junction table with student/course references.

## DAO Classes and CRUD
- `StudentDAO`: create, read, update, delete students.
- `CourseDAO`: create, read, update, delete courses.
- `EnrollmentDAO`: create, read, update, delete enrollments and reporting queries.

## Reports from Database (At least 5)
1. Students per major.
2. Courses by enrollment count.
3. Average grade per course.
4. Semester summary (count + average grade).
5. Students at risk (average grade < 60).

## UML Class Diagram
```mermaid
classDiagram
class Student {
  +int id
  +string full_name
  +string email
  +string major
  +validate()
}
class Course {
  +int id
  +string title
  +string code
  +int credits
  +validate()
}
class Enrollment {
  +int id
  +int student_id
  +int course_id
  +string semester
  +float grade
  +validate()
}
class StudentDAO {
  +create(student)
  +getAll()
  +getById(id)
  +update(id, student)
  +delete(id)
}
class CourseDAO {
  +create(course)
  +getAll()
  +getById(id)
  +update(id, course)
  +delete(id)
}
class EnrollmentDAO {
  +create(enrollment)
  +getAllDetailed()
  +getById(id)
  +update(id, enrollment)
  +delete(id)
  +reports()
}
StudentDAO --> Student
CourseDAO --> Course
EnrollmentDAO --> Enrollment
Enrollment --> Student : references
Enrollment --> Course : references
```

## Screenshots
Add screenshots to `media/screenshots/` and link them:
- Home page: `media/screenshots/home.png`
- Students page: `media/screenshots/students.png`
- Courses page: `media/screenshots/courses.png`
- Enrollments page: `media/screenshots/enrollments.png`
- Reports page: `media/screenshots/reports.png`

## Weekly Meeting Documentation
-

## Submission Media Links
- GitHub Repository: [REPLACE_WITH_GITHUB_REPO_LINK](https://github.com/AnvarZamirov/OOP_3)
- PowerPoint Presentation: [REPLACE_WITH_PRESENTATION_LINK]()[Campus Course Tracker - Anvar Final.pdf](Campus%20Course%20Tracker%20-%20Anvar%20Final.pdf)
- Database Export / SQL Docs: [Database Export](https://drive.google.com/file/d/1ABCXYZ123/view?usp=sharing)


## Commit History Requirement
Create meaningful commits over time.  
Start commit history at least 3+ weeks before final submission date.

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start server:
   ```bash
   npm start
   ```
3. Open:
   `http://localhost:3000`

## Unit Testing
Run:
```bash
npm test
```

## Presentation Structure Checklist
1. Cover slide (title + team members)
2. Introduction and significance
3. Team roles
4. Requirements
5. Code overview (MVC + DAO + DB)
6. Demonstration
7. Feedback received and fixes
8. Future improvements
9. Conclusion
10. Q&A and OOP concepts explanation by each member
