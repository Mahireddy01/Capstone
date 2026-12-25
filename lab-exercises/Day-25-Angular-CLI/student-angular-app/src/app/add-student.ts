import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { Student, StudentService, errorText } from './student.service';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <p>{{ message() }}</p>
    <h2>Reactive form</h2>
    <form [formGroup]="form" (ngSubmit)="submitReactive()">
      <input formControlName="studentName" placeholder="Name (min 3)" />
      <input formControlName="department" placeholder="Department (letters)" />
      <input formControlName="email" placeholder="Email" />
      <input formControlName="marks" type="number" placeholder="Marks" />
      <button>Submit</button>
    </form>
    @for (name of names; track name) {
      @if (form.controls[name].invalid && form.controls[name].touched) {
        <p style="color:red">{{ name }} is invalid</p>
      }
    }

    <h2>Template-driven form</h2>
    <form #f="ngForm" (ngSubmit)="submitTemplate(f)">
      <input name="studentName" [(ngModel)]="model.studentName" required minlength="3" placeholder="Name" />
      <input name="department" [(ngModel)]="model.department" required pattern="[A-Za-z]{2,10}" placeholder="Department" />
      <input name="email" [(ngModel)]="model.email" required email placeholder="Email" />
      <input name="marks" type="number" [(ngModel)]="model.marks" required min="0" max="100" placeholder="Marks" />
      <button>Submit</button>
    </form>
    @if (f.submitted && f.invalid) {
      <p style="color:red">Check: name (min 3), department (letters), valid email, marks 0 to 100.</p>
    }
  `,
})
export class AddStudent {
  private service = inject(StudentService);
  message = signal('');
  names = ['studentName', 'department', 'email', 'marks'] as const;
  model: Student = { studentName: '', department: '', email: '', marks: 0 };
  form = inject(FormBuilder).nonNullable.group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],
    department: ['', [Validators.required, Validators.pattern('[A-Za-z]{2,10}')]],
    email: ['', [Validators.required, Validators.email]],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  submitReactive() {
    this.form.markAllAsTouched();
    if (this.form.valid) this.send(this.form.getRawValue());
  }

  submitTemplate(f: NgForm) {
    if (f.valid) this.send({ ...this.model });
  }

  private send(student: Student) {
    this.service.addStudent(student).subscribe({
      next: (s) => this.message.set(`Saved with ID ${s.studentId}`),
      error: (e) => this.message.set(errorText(e)),
    });
  }
}
