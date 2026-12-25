import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Student, StudentService, errorText } from './student.service';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  template: `
    <h2>Student Profile</h2>
    <p style="color:red">{{ error() }}</p>
    @if (student(); as s) {
      <h3>{{ s.studentName }}</h3>
      <input [value]="s.email" readonly />
      <p>Two-way binding: <input [(ngModel)]="s.studentName" /></p>
      <button (click)="save(s)">Save</button>
    }
    <button (click)="back()">Back</button>
  `,
})
export class Profile implements OnInit {
  private service = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  student = signal<Student | null>(null);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getStudentById(id).subscribe({
      next: (s) => this.student.set(s),
      error: (e) => this.error.set(errorText(e)),
    });
  }

  save(s: Student) {
    this.service.updateStudent(s.studentId!, s).subscribe({
      next: () => this.back(),
      error: (e) => this.error.set(errorText(e)),
    });
  }

  back() { this.router.navigate(['/students']); }
}
