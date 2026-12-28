import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Student } from './student.service';

@Component({
  selector: 'app-student-dialog',
  imports: [ReactiveFormsModule, MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule],
  template: `
    <h2 mat-dialog-title>Student</h2>
    <form [formGroup]="form" (ngSubmit)="save()">
      <mat-dialog-content>
        <mat-form-field><mat-label>Name</mat-label><input matInput formControlName="studentName" /></mat-form-field>
        <mat-form-field><mat-label>Department</mat-label><input matInput formControlName="department" /></mat-form-field>
        <mat-form-field><mat-label>Email</mat-label><input matInput formControlName="email" /></mat-form-field>
        <mat-form-field><mat-label>Marks</mat-label><input matInput type="number" formControlName="marks" /></mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions>
        <button mat-button type="button" mat-dialog-close>Cancel</button>
        <button mat-raised-button type="submit" [disabled]="form.invalid">Save</button>
      </mat-dialog-actions>
    </form>`,
})
export class StudentDialog {
  private ref = inject(MatDialogRef<StudentDialog>);
  private data = inject<Student | null>(MAT_DIALOG_DATA);
  form = inject(FormBuilder).nonNullable.group({
    studentName: [this.data?.studentName ?? '', Validators.required],
    department: [this.data?.department ?? '', Validators.required],
    email: [this.data?.email ?? '', [Validators.required, Validators.email]],
    marks: [this.data?.marks ?? 0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  save() { this.ref.close(this.form.getRawValue()); }
}
