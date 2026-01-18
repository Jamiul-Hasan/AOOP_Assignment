# 🎓 Lab Test One: Full-Stack CRUD Application

## Student Management System

This is a complete full-stack application demonstrating CRUD (Create, Read, Update, Delete) operations using modern web technologies.

---

## 📋 Requirements Met

### ✅ Part 1: GitHub Codespaces Configuration
- [x] Development environment configured with `.devcontainer/devcontainer.json`
- [x] Automatic installation of Java 17, Maven, Node.js LTS, npm
- [x] Post-create script installs all dependencies
- [x] Both frontend and backend ready to run

### ✅ Part 2: Backend - Spring Boot REST API
- [x] Entity: `Student` with fields (id, name, email, department, cgpa)
- [x] Repository: `StudentRepository` extending `JpaRepository`
- [x] Service: `StudentService` with business logic
- [x] Controller: `StudentController` with all REST endpoints

**REST API Endpoints:**
| Method | Endpoint | Description |
|--------|----------|------------|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve student by ID |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/{id}` | Update entire student |
| PATCH | `/api/students/{id}` | Partially update student |
| DELETE | `/api/students/{id}` | Delete student |

**Configuration:**
- Application runs on port **8080**
- H2 in-memory database enabled
- H2 Console accessible at `http://localhost:8080/h2-console`
- CORS enabled for frontend access

### ✅ Part 3: Frontend - React TypeScript Application
- [x] React 18 with TypeScript
- [x] `StudentForm` component for adding/updating students
- [x] `StudentList` component for displaying students
- [x] `StudentService` with Axios for API calls
- [x] Full CRUD functionality integrated
- [x] Colorful, responsive UI with professional styling

**Features:**
- Display all students in a formatted table
- Add new students with validation
- Edit existing students
- Delete students with confirmation
- Real-time list updates after CRUD operations
- Error handling and success messages
- Loading and empty states

---

## 🚀 Getting Started

### Option 1: GitHub Codespaces (Recommended)
1. Click **Code** → **Codespaces** → **Create codespace on main**
2. Wait for environment setup (automatic)
3. Follow the instructions below to run applications

### Option 2: Local Development

#### Prerequisites
- Java 17+
- Maven 3.6+
- Node.js LTS
- npm 8+

#### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs at: `http://localhost:8080`

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs at: `http://localhost:3000`

---

## 📦 Project Structure

```
student-management-system/
├── .devcontainer/
│   ├── devcontainer.json          # Codespaces configuration
│   └── post-create.sh             # Automated setup script
├── backend/
│   ├── src/main/java/com/studentmanagement/
│   │   ├── StudentManagementApplication.java
│   │   ├── entity/
│   │   │   └── Student.java
│   │   ├── repository/
│   │   │   └── StudentRepository.java
│   │   ├── service/
│   │   │   └── StudentService.java
│   │   └── controller/
│   │       └── StudentController.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.tsx
│   │   │   └── StudentList.tsx
│   │   ├── services/
│   │   │   └── StudentService.ts
│   │   ├── types/
│   │   │   └── Student.ts
│   │   ├── styles/
│   │   │   ├── StudentForm.css
│   │   │   ├── StudentList.css
│   │   │   └── global.css
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.tsx
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── tsconfig.json
├── README.md
└── LAB_TEST_ONE.md
```

---

## 🎨 UI Design Features

- **Bright Purple Gradient Header** with yellow accent border
- **Colorful Buttons**:
  - 🟢 Green for Add/Submit
  - 🟡 Yellow for Edit
  - 🔴 Red for Delete
- **Card-Style Layout** with shadows and depth
- **Smooth Animations** on load and interactions
- **Responsive Design** for mobile and desktop
- **Professional Table** with gradient header and hover effects
- **Form Validation** with helpful error messages

---

## 🔗 API Usage Examples

### Get All Students
```bash
curl http://localhost:8080/api/students
```

### Get Student by ID
```bash
curl http://localhost:8080/api/students/1
```

### Create Student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "department": "Computer Science",
    "cgpa": 3.8
  }'
```

### Update Student (PUT)
```bash
curl -X PUT http://localhost:8080/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "department": "Electronics",
    "cgpa": 3.9
  }'
```

### Partial Update Student (PATCH)
```bash
curl -X PATCH http://localhost:8080/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "cgpa": 4.0
  }'
```

### Delete Student
```bash
curl -X DELETE http://localhost:8080/api/students/1
```

---

## 🧪 Testing CRUD Operations

1. **Create**: Open frontend at `http://localhost:3000`, fill form, click "Add Student"
2. **Read**: Student list displays all students from database
3. **Update**: Click "Edit" button, modify fields, click "Update Student"
4. **Delete**: Click "Delete" button, confirm deletion

---

## 🛠 Technologies

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 In-Memory Database
- Maven

### Frontend
- React 18
- TypeScript
- Axios
- CSS3 (Pure CSS, no frameworks)

---

## 📝 OOP Principles Applied

1. **Encapsulation**: Private fields with getters/setters in Student entity
2. **Separation of Concerns**: Controller → Service → Repository layers
3. **Abstraction**: Interface-based repository pattern
4. **Reusability**: Modular components and services
5. **Inheritance**: StudentRepository extends JpaRepository

---

## ✅ Submission Checklist

- [x] GitHub Codespaces environment configured
- [x] Backend REST API with all CRUD endpoints functional
- [x] Frontend React TypeScript UI complete
- [x] Full integration between frontend and backend
- [x] All CRUD operations working correctly
- [x] Application runs without errors
- [x] Professional UI with colorful styling
- [x] Proper error handling and validation
- [x] Responsive design
- [x] Complete documentation

---

## 📚 Learning Outcomes

By completing this lab test, you have demonstrated:
- ✅ Full-stack development capability
- ✅ REST API design and implementation
- ✅ React TypeScript component development
- ✅ CRUD operations with database
- ✅ Frontend-backend integration
- ✅ GitHub Codespaces configuration
- ✅ OOP principles in practice
- ✅ Professional UI/UX design

---

## 🎯 Next Steps

To enhance the application further, consider:
- Add authentication (JWT)
- Add email validation
- Add pagination for large datasets
- Add search and filter functionality
- Add export to CSV
- Add student photo uploads
- Add date fields (enrollment date, etc.)
- Add unit and integration tests

---

## 📞 Support

For issues or questions, refer to:
- Backend errors: Check console output
- Frontend errors: Check browser DevTools
- Database: H2 Console at `http://localhost:8080/h2-console`
- Logs: Spring Boot logs in terminal

---

**Student Management System** - A Complete Full-Stack CRUD Application ✨
