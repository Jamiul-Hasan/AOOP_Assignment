import axios from 'axios';
import { Student } from '../types/Student';

const API_URL = 'http://localhost:8080/api/students';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all students
export const getAllStudents = async (): Promise<Student[]> => {
  try {
    const response = await axiosInstance.get<Student[]>('/');
    return response.data;
  } catch (error) {
    console.error('Error fetching students:', error);
    throw error;
  }
};

// Get student by id
export const getStudentById = async (id: number): Promise<Student> => {
  try {
    const response = await axiosInstance.get<Student>(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching student with id ${id}:`, error);
    throw error;
  }
};

// Create a new student
export const createStudent = async (student: Omit<Student, 'id'>): Promise<Student> => {
  try {
    const response = await axiosInstance.post<Student>('/', student);
    return response.data;
  } catch (error) {
    console.error('Error creating student:', error);
    throw error;
  }
};

// Update student (PUT - full update)
export const updateStudent = async (id: number, student: Omit<Student, 'id'>): Promise<Student> => {
  try {
    const response = await axiosInstance.put<Student>(`/${id}`, student);
    return response.data;
  } catch (error) {
    console.error(`Error updating student with id ${id}:`, error);
    throw error;
  }
};

// Partial update student (PATCH)
export const partialUpdateStudent = async (
  id: number,
  studentDetails: Partial<Omit<Student, 'id'>>
): Promise<Student> => {
  try {
    const response = await axiosInstance.patch<Student>(`/${id}`, studentDetails);
    return response.data;
  } catch (error) {
    console.error(`Error partially updating student with id ${id}:`, error);
    throw error;
  }
};

// Delete student
export const deleteStudent = async (id: number): Promise<void> => {
  try {
    await axiosInstance.delete<void>(`/${id}`);
  } catch (error) {
    console.error(`Error deleting student with id ${id}:`, error);
    throw error;
  }
};

export default axiosInstance;
