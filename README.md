# AOOP_Assignment
Student Management System
# 🎓 Student Management System (Full-Stack CRUD Application)

## 📌 Project Overview
The **Student Management System** is a full-stack web application developed to demonstrate **CRUD (Create, Read, Update, Delete)** operations using modern web technologies.

This project is built as part of an **Advanced OOP Lab Test** and showcases:
- Backend development using **Spring Boot REST API**
- Frontend development using **React with TypeScript**
- Frontend–backend integration
- Object-Oriented Programming (OOP) principles
- Automated development environment using **GitHub Codespaces**

---

## 🚀 Technologies Used

### Backend
- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA
- H2 In-Memory Database
- Maven

### Frontend
- React
- TypeScript
- Axios
- CSS (Colorful and user-friendly UI)

### Tools
- GitHub Codespaces
- VS Code

---

## 📂 Project Structure

advance-oop-tests/
├── .devcontainer/
│ └── devcontainer.json
├── backend/
│ └── Spring Boot application
├── frontend/
│ └── React TypeScript application
├── README.md
└── LAB_TEST_ONE.md


---

## 🧠 Application Features

### ✅ Backend (Spring Boot REST API)
- Create Student
- Retrieve all Students
- Retrieve Student by ID
- Update Student (PUT)
- Partial Update Student (PATCH)
- Delete Student

### ✅ Frontend (React + TypeScript)
- Display all students in a table
- Add new students using a form
- Edit existing students
- Delete students
- Colorful and user-friendly UI
- Fully integrated with backend API

---

## 🧪 Student Entity Structure

| Field | Type |
|-----|-----|
| id | Long |
| name | String |
| email | String |
| department | String |
| cgpa | Double |

---

## 🔗 REST API Endpoints

| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/{id}` | Update entire student |
| PATCH | `/api/students/{id}` | Partially update student |
| DELETE | `/api/students/{id}` | Delete student |

---

## ▶️ How to Run the Project

### 1️⃣ Open in GitHub Codespaces
- Click **Code → Codespaces → Create codespace on main**
- Wait for environment setup to complete

---

### 2️⃣ Run Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
Backend runs at:

http://localhost:8080
H2 Console:

http://localhost:8080/h2-console
3️⃣ Run Frontend (React)
cd frontend
npm install
npm start
Frontend runs at:

http://localhost:3000
🎨 UI Design
Bright header colors

Green buttons for Add

Yellow buttons for Edit

Red buttons for Delete

Card-based layout with shadows

Hover effects for better user experience

🧩 OOP Principles Applied
Encapsulation: Private fields with getters/setters

Separation of Concerns: Controller, Service, Repository layers

Reusability: Modular components and services

✅ Lab Test Checklist
✔ GitHub Codespaces configured

✔ Backend REST API fully functional

✔ All HTTP methods implemented

✔ Frontend CRUD UI complete

✔ Frontend & backend integrated

✔ Application runs without errors

👨‍🎓 Author
Student Management System
Developed for Advanced OOP Lab Test