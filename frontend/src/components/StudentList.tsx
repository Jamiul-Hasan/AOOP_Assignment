import React, { useState, useEffect } from 'react';
import { Student } from '../types/Student';
import { getAllStudents, deleteStudent } from '../services/StudentService';
import '../styles/StudentList.css';

interface StudentListProps {
  onEdit: (student: Student) => void;
  refreshTrigger: number;
}

const StudentList: React.FC<StudentListProps> = ({ onEdit, refreshTrigger }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all students on component mount and when refreshTrigger changes
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllStudents();
        setStudents(data);
      } catch (err) {
        setError('Failed to fetch students. Please try again.');
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [refreshTrigger]);

  // Handle delete student
  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id);
        setStudents(students.filter(student => student.id !== id));
        alert('Student deleted successfully!');
      } catch (err) {
        setError('Failed to delete student. Please try again.');
        console.error('Error deleting student:', err);
      }
    }
  };

  // Loading state
  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  // Error state
  if (error) {
    return <div className="error">{error}</div>;
  }

  // Empty state
  if (students.length === 0) {
    return <div className="empty-state">No students found. Add a new student to get started!</div>;
  }

  return (
    <div className="student-list">
      <h2>Student List</h2>
      <div className="table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>CGPA</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>{student.cgpa.toFixed(2)}</td>
                <td className="actions">
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(student)}
                    title="Edit Student"
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(student.id)}
                    title="Delete Student"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
