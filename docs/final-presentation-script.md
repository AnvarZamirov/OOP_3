# Campus Course Tracker - Full Presentation Script

## Slide 1 - Cover Slide
**Title:** Campus Course Tracker  
**Subtitle:** Final Coursework Project (MVC Web Application)  
**Team Members:**  
- Member 1 - Full Name  
- Member 2 - Full Name  
- Member 3 - Full Name  

**Speaker text:**  
Good day. We are presenting our final coursework project called Campus Course Tracker.  
This is a web application built using MVC architecture for managing students, courses, and enrollments.

---

## Slide 2 - Introduction
**Slide points:**
- Academic management web platform
- Built for clean data handling and reporting
- Focus on OOP, MVC, DAO, database, and testing

**Speaker text:**  
The purpose of this project is to automate basic university academic operations.  
Our system stores student data, course data, and enrollment data, and provides reports for analysis.  
The project demonstrates practical use of OOP principles, MVC architecture, database design, and validation.

---

## Slide 3 - Team Members and Roles
**Slide points:**
- Member 1: Backend + Database schema + DAO
- Member 2: Controllers + Validation + Reports
- Member 3: Views/UI + Responsive design + Docs/Presentation

**Speaker text:**  
Our team distributed responsibilities clearly.  
The first member focused on backend and data layer, the second member implemented business flow through controllers and reporting logic, and the third member completed the frontend user interface, responsive behavior, and final documentation.

---

## Slide 4 - Project Requirements (from assignment)
**Slide points:**
- README with all required sections
- 10+ key functionalities
- MVC architecture
- GUI + responsive design
- Exception notifications for wrong input
- Unit tests for model methods
- Database with 3+ tables
- DAO CRUD operations
- 5 database reports

**Speaker text:**  
This slide maps the assignment requirements to our implementation.  
We completed all mandatory technical components: MVC, DAO, testing, reporting, responsive GUI, and database requirements.

---

## Slide 5 - Functional Requirements Implemented
**Slide points:**
1. Create/update/delete students  
2. Create/update/delete courses  
3. Create/update/delete enrollments  
4. Input validation and error messages  
5. Reports dashboard with 5 SQL reports  
6. Responsive pages for all modules  
7. Navigation dashboard  
8. Data persistence in SQLite  
9. DAO abstraction for CRUD operations  
10. Unit tests for model validation

**Speaker text:**  
These are the core functionalities of the system.  
Each module is accessible through the web interface and connected to persistent database storage.

---

## Slide 6 - Architecture Overview (MVC + DAO)
**Slide points:**
- Model: `Student`, `Course`, `Enrollment`
- View: EJS templates
- Controller: request handling and flow
- DAO: SQL CRUD and report queries
- Database: SQLite

**Speaker text:**  
The architecture separates concerns clearly.  
Models contain validation and data structure logic.  
Controllers process user actions and coordinate between views and DAO.  
DAO classes handle all SQL operations, improving code readability and maintainability.

---

## Slide 7 - Database Design
**Slide points:**
- `students(id, full_name, email, major, created_at)`
- `courses(id, title, code, credits, created_at)`
- `enrollments(id, student_id, course_id, semester, grade, created_at)`
- Foreign keys and unique constraints

**Speaker text:**  
Our database includes three normalized tables.  
The enrollments table links students and courses and stores semester and grade information.  
We used constraints for data integrity such as unique email, unique course code, and unique enrollment per student-course-semester.

---

## Slide 8 - DAO and CRUD Demonstration
**Slide points:**
- `StudentDAO`: create/get/update/delete
- `CourseDAO`: create/get/update/delete
- `EnrollmentDAO`: create/get/update/delete + detailed joins + reports

**Speaker text:**  
The DAO layer encapsulates all SQL statements.  
This improves maintainability because business logic does not directly depend on SQL in controllers.

---

## Slide 9 - GUI and UX
**Slide points:**
- Modern dashboard style
- Card-based layout
- Responsive forms and tables
- Notifications for errors and success actions

**Speaker text:**  
We improved the design with a modern color palette, enhanced navigation, responsive layout, and clear feedback messages.  
The interface remains simple and user-friendly for demonstration.

---

## Slide 10 - Validation and Exception Notifications
**Slide points:**
- Student validation: name, email, major
- Course validation: title, code, credits range (1-6)
- Enrollment validation: IDs, semester, grade range (0-100)
- User sees readable error messages

**Speaker text:**  
Invalid input is handled through model validation.  
If validation fails, the user receives an immediate error notification in the interface.

---

## Slide 11 - Reports (5 Required)
**Slide points:**
1. Students per major  
2. Courses by enrollment count  
3. Average grade per course  
4. Semester summary  
5. Students at risk (average grade < 60)

**Speaker text:**  
These reports are generated directly from SQL queries and displayed in the reports module.  
They help demonstrate analytical use of relational data, not only CRUD operations.

---

## Slide 12 - Unit Testing
**Slide points:**
- Model unit tests using Node test runner
- Positive and negative validation checks
- Ensures business logic correctness

**Speaker text:**  
We added unit tests for model validation rules to ensure reliability.  
The tests verify both valid scenarios and expected failures.

---

## Slide 13 - Code Overview
**Slide points:**
- `src/models` - domain entities + validation
- `src/dao` - SQL data access
- `src/controllers` - request handlers
- `src/views` - EJS pages
- `src/routes` - endpoint mapping
- `src/config/database.js` - DB init

**Speaker text:**  
This is a concise map of the project structure showing clear modularity and maintainable organization.

---

## Slide 14 - Live Demonstration Plan
**Slide points (demo sequence):**
1. Open Home page  
2. Add student  
3. Add course  
4. Create enrollment  
5. Enter grade and update  
6. Trigger wrong input and show error  
7. Open reports page and explain each report

**Speaker text:**  
During the demo, we will show end-to-end flow from data input to reporting and validation feedback.

---

## Slide 15 - Feedback Received and Actions Taken
**Slide points:**
- Feedback: improve visual quality  
  Action: redesigned UI theme and layout
- Feedback: clearer architecture mapping  
  Action: documented MVC/DAO layers in README
- Feedback: stronger reliability evidence  
  Action: added model unit tests

**Speaker text:**  
We iterated based on feedback and improved the project in UI, architecture documentation, and testing coverage.

---

## Slide 16 - Future Improvements
**Slide points:**
- Authentication and role-based access
- Search/filter/pagination
- Export reports to PDF/Excel
- Charts for analytics dashboard
- REST API + frontend framework version

**Speaker text:**  
In future versions, this system can be extended with authentication, richer analytics, and larger-scale architecture.

---

## Slide 17 - Conclusion
**Slide points:**
- All key assignment requirements completed
- Practical implementation of OOP + MVC + DAO
- Clean, testable, and extensible project

**Speaker text:**  
To conclude, this project demonstrates full-stack development with clean architecture and real database workflows, aligned with coursework requirements.

---

## Slide 18 - QA: OOP Concepts (for each member)
**Slide points:**
- Encapsulation
- Abstraction
- Inheritance (conceptual explanation)
- Polymorphism (conceptual explanation)
- Composition and separation of concerns

**Speaker text example:**
- **Encapsulation:** Each model class wraps fields and validation behavior.  
- **Abstraction:** DAO hides SQL details from controllers.  
- **Inheritance:** While not heavily used in this version, we explain where base model patterns could be applied.  
- **Polymorphism:** Validation methods share common interface (`validate`) across models.  
- **Composition:** Controllers compose DAOs and models to execute user actions.

---

## Backup Slide - Submission Checklist
**Checklist:**
- README complete
- GitHub link ready
- Media links (presentation/video/database docs) added
- Weekly meeting links added
- Commit history visible
- All members submit repository link

---

## Fast Copy Version (for PowerPoint)
Use one slide per section above.  
Recommended timing: 10-12 minutes presentation + 3-5 minutes Q&A.
