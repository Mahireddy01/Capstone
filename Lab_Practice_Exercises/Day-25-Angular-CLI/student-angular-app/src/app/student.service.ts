import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Student {
  studentId?: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

export function errorText(e: any): string {
  const message = e?.error?.message;
  if (!message) return 'Request failed. Is the backend running?';
  return typeof message === 'string' ? message : Object.values(message).join(', ');
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  getStudents() { return this.http.get<Student[]>('/api/students'); }
  getStudentById(id: number) { return this.http.get<Student>(`/api/students/${id}`); }
  addStudent(s: Student) { return this.http.post<Student>('/api/students', s); }
  updateStudent(id: number, s: Student) { return this.http.put<Student>(`/api/students/${id}`, s); }
  deleteStudent(id: number) { return this.http.delete<void>(`/api/students/${id}`); }
}
