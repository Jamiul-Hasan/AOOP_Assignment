import React, { useState, useEffect } from 'react';
import { Student } from '../types/Student';
import { createStudent, updateStudent } from '../services/StudentService';
import '../styles/StudentForm.css';

interface StudentFormProps {
  editingStudent: Student | null;
  onSuccess: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ editingStudent, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    cgpa: '',
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Populate form when editing a student
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        department: editingStudent.department,
        cgpa: editingStudent.cgpa.toString(),
      });
    } else {
      resetForm();
    }
  }, [editingStudent]);

  // Reset form to initial state
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      department: '',
      cgpa: '',
    });
    setError(null);
    setSuccess(null);
  };

  // Handle input change - controlled inputs
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validate form data
  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setError('Name is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email');
      return false;
    }
    if (!formData.department.trim()) {
      setError('Department is required');
      return false;
    }
    if (!formData.cgpa) {
      setError('CGPA is required');
      return false;
    }
    const cgpaValue = parseFloat(formData.cgpa);
    if (isNaN(cgpaValue) || cgpaValue < 0 || cgpaValue > 4.0) {
      setError('CGPA must be between 0 and 4.0');
      return false;
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      const studentData = {
        name: formData.name,
        email: formData.email,
        department: formData.department,
        cgpa: parseFloat(formData.cgpa),
      };

      if (editingStudent) {
        // Update existing student
        await updateStudent(editingStudent.id, studentData);
        setSuccess('Student updated successfully!');
      } else {
        // Create new student
        await createStudent(studentData);
        setSuccess('Student added successfully!');
      }

      resetForm();
      onSuccess();
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'An error occurred. Please try again.'
      );
      console.error('Error submitting form:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-form-container">
      <form className="student-form" onSubmit={handleSubmit}>
        <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter student name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter student email"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            disabled={loading}
          >
            <option value="">Select a department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
            <option value="Electrical">Electrical</option>
            <option value="Chemical">Chemical</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="cgpa">CGPA (0.0 - 4.0)</label>
          <input
            type="number"
            id="cgpa"
            name="cgpa"
            value={formData.cgpa}
            onChange={handleInputChange}
            placeholder="Enter CGPA"
            step="0.01"
            min="0"
            max="4.0"
            disabled={loading}
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-submit"
            disabled={loading}
          >
            {loading ? 'Processing...' : editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn-cancel"
              onClick={() => {
                resetForm();
                onSuccess();
              }}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
