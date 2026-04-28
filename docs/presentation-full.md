# Campus Course Tracker - Full Presentation Script

## Slide 1 - Cover
**Title:** Campus Course Tracker  
**Subtitle:** MVC Web Application for Academic Management  
**Team Members:**  
- Member 1 - Full Name  
- Member 2 - Full Name  
- Member 3 - Full Name  

**Speaker text:**  
Hello everyone. We are presenting our final coursework project called Campus Course Tracker.  
It is a web application built with MVC architecture to manage students, courses, and enrollments.

---

## Slide 2 - Introduction and Significance
**Problem:** Universities and student teams need a simple way to manage academic records in one place.  
**Solution:** A centralized web system with CRUD operations, validation, and reporting.  
**Why it matters:** Reduces manual tracking and provides clear analytics for decision-making.

**Speaker text:**  
Our project solves the problem of scattered academic data.  
Instead of spreadsheets or manual records, users can work with one system that stores structured data and generates reports.

---

## Slide 3 - Team Members and Roles
**Member 1:** Backend and database architecture (Models, DAO, DB schema).  
**Member 2:** Controllers, routing, validation, exception notifications.  
**Member 3:** GUI design, responsive layout, documentation, presentation prep.

**Speaker text:**  
We split the work by architectural layers, which made collaboration efficient and aligned with MVC principles.

---

## Slide 4 - Project Requirements (Checklist)
1. MVC architecture implemented  
2. GUI with user-friendly design  
3. Responsive design  
4. Input validation and notifications  
5. Database with at least 3 tables  
6. DAO classes for CRUD  
7. 5 database reports  
8. Unit testing for model methods  
9. Clean and valid code  
10. README with all required sections

**Speaker text:**  
This slide maps our implementation directly to grading requirements.  
Each required item has been completed and documented in the repository.

---

## Slide 5 - Technology Stack
- **Backend:** Node.js, Express  
- **View:** EJS templates + CSS  
- **Database:** SQLite (`better-sqlite3`)  
- **Testing:** Node built-in test runner (`node --test`)  
- **Architecture:** MVC + DAO

**Speaker text:**  
We chose a lightweight but production-like stack that demonstrates backend logic, separation of concerns, and web UI development.

---

## Slide 6 - System Architecture (MVC + DAO)
**Model:**  
- `Student`, `Course`, `Enrollment` classes with validation logic.

**View:**  
- EJS pages for Home, Students, Courses, Enrollments, Reports.

**Controller:**  
- Receives user input, validates through model, calls DAO, renders views.

**DAO Layer:**  
- Encapsulates SQL operations and report queries.

**Speaker text:**  
MVC keeps our code structured and easy to maintain.  
DAO isolates database queries, so controllers stay clean and focused on request handling.

---

## Slide 7 - Database Design
**Tables:**
- `students(id, full_name, email, major, created_at)`
- `courses(id, title, code, credits, created_at)`
- `enrollments(id, student_id, course_id, semester, grade, created_at)`

**Relationships:**
- One student -> many enrollments
- One course -> many enrollments
- `enrollments` is the junction table

**Speaker text:**  
Our database is normalized and enforces constraints like unique email, unique course code, and unique enrollment per student-course-semester.

---

## Slide 8 - Core Functionalities Demo Plan
1. Add a student  
2. Add a course  
3. Create enrollment  
4. Update a record  
5. Delete a record  
6. Show validation error for incorrect input  
7. Open reports page

**Speaker text:**  
During the live demo, we will walk through this exact flow to show full CRUD and analytics behavior.

---

## Slide 9 - Exception Handling and Validation
**Examples of protected inputs:**
- Invalid email format  
- Course credits outside 1..6  
- Missing semester  
- Grade outside 0..100  

**UI behavior:**  
- Shows clear success/error notification messages on relevant pages.

**Speaker text:**  
Validation is implemented in Model classes to keep business rules centralized and reusable.

---

## Slide 10 - Responsive GUI and UX
**UI improvements:**
- Modern card-based layout  
- Styled navigation and hero section  
- Mobile-friendly forms and table wrapping  
- Consistent typography and interaction states

**Speaker text:**  
We improved visual hierarchy and responsiveness so the app remains usable on desktop and mobile screens.

---

## Slide 11 - Reports (5 SQL Analytics Sections)
1. Students per major  
2. Courses by enrollment count  
3. Average grade per course  
4. Semester summary  
5. Students at risk (avg grade < 60)

**Speaker text:**  
Reports are generated with SQL aggregation and grouping queries and displayed on the reports page for quick academic insight.

---

## Slide 12 - Unit Testing
**What is tested:**
- Model validation success and failure scenarios  
- Student validation  
- Course validation  
- Enrollment validation

**Command:**  
`npm test`

**Speaker text:**  
Unit tests verify that model-level business rules are correct and reduce regression risk.

---

## Slide 13 - Feedback and Improvements Applied
**Feedback received:**
- Improve visual design  
- Make error messages clearer  
- Increase code structure clarity for review

**Actions taken:**
- Upgraded CSS and layout  
- Added clearer alerts and validation messages  
- Kept strict MVC + DAO organization

**Speaker text:**  
We iterated after feedback and focused on usability and readability without overcomplicating the project.

---

## Slide 14 - Future Improvements
- Authentication and role-based access  
- Export reports to PDF/Excel  
- Chart visualizations for analytics  
- Search and pagination  
- Docker deployment and CI pipeline

**Speaker text:**  
These improvements would make the system closer to a production-ready university platform.

---

## Slide 15 - Conclusion
**Key takeaways:**
- All coursework requirements are satisfied  
- Clean MVC architecture with DAO and SQL reports  
- Validated, testable, and user-friendly web application

**Speaker text:**  
In summary, our project demonstrates practical OOP, database integration, and structured web development aligned with all rubric criteria.

---

## Slide 16 - QA: OOP Concepts (Per Member)
### Member 1 - Encapsulation
- Model classes encapsulate validation logic inside methods.
- Data and behavior are packaged together.

### Member 2 - Abstraction
- DAO classes abstract SQL details behind simple CRUD methods.
- Controllers do not need to know raw query internals.

### Member 3 - Inheritance/Polymorphism (discussion-ready)
- Current project mainly uses composition and class-based design.
- Polymorphism can be extended by introducing shared base validators/interfaces for models.

**Sample QA answers:**
1. **Why MVC?**  
   To separate concerns, improve maintainability, and support teamwork.
2. **Where is OOP used?**  
   In model classes with constructors, methods, and validation behavior.
3. **Why DAO layer?**  
   To isolate data access logic and keep controllers clean.
4. **How do you ensure reliability?**  
   Through input validation, DB constraints, and unit tests.

---

## Slide 17 - Links Slide (Submission)
- GitHub Repository: `REPLACE_LINK`
- Presentation Link: `REPLACE_LINK`
- Demo Video Link: `REPLACE_LINK`
- Weekly Meeting Docs: `REPLACE_LINK`
- Database/SQL Material: `REPLACE_LINK`

**Speaker text:**  
All required materials are shared through accessible links, with permission set to anyone with the link.
