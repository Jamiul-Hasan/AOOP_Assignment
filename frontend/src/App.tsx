import React, { useState } from 'react';
import './App.css';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { Student } from './types/Student';

const App: React.FC = () => {
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  // Handle edit button click - set student to edit
  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    // Scroll to form
    const formElement = document.getElementById('student-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle form submission success - refresh list and clear edit state
  const handleFormSuccess = () => {
    setEditingStudent(null);
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎓 Student Management System</h1>
        <p>Full-Stack CRUD Application with React & Spring Boot</p>
      </header>

      <div className="main-container">
        <div id="student-form">
          <StudentForm
            editingStudent={editingStudent}
            onSuccess={handleFormSuccess}
          />
        </div>

        <StudentList
          onEdit={handleEditStudent}
          refreshTrigger={refreshTrigger}
        />
      </div>
    </div>
  );
};

export default App;
