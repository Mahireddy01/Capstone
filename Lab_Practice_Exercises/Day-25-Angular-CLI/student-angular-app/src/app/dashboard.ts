import { AfterViewInit, Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Student, StudentService, errorText } from './student.service';
import { StudentDialog } from './student-dialog';

@Component({
  selector: 'app-dashboard',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatPaginatorModule, MatSortModule, MatTableModule],
  template: `
    <h2>Dashboard</h2>
    <p style="color:red">{{ error() }}</p>
    <button mat-raised-button (click)="open()">Add student</button>
    <mat-form-field><mat-label>Search</mat-label><input matInput #q (input)="data.filter = q.value.trim().toLowerCase()" /></mat-form-field>
    <table mat-table [dataSource]="data" matSort>
      <ng-container matColumnDef="studentName">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
        <td mat-cell *matCellDef="let s">{{ s.studentName }}</td>
      </ng-container>
      <ng-container matColumnDef="department">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th>
        <td mat-cell *matCellDef="let s">{{ s.department }}</td>
      </ng-container>
      <ng-container matColumnDef="marks">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Marks</th>
        <td mat-cell *matCellDef="let s">{{ s.marks }}</td>
      </ng-container>
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef>Actions</th>
        <td mat-cell *matCellDef="let s">
          <button mat-button (click)="open(s)">Edit</button>
          <button mat-button (click)="remove(s)">Delete</button>
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="columns"></tr>
      <tr mat-row *matRowDef="let row; columns: columns"></tr>
    </table>
    <mat-paginator [pageSize]="5" [pageSizeOptions]="[5, 10]" />
  `,
})
export class Dashboard implements OnInit, AfterViewInit {
  private service = inject(StudentService);
  private dialog = inject(MatDialog);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  columns = ['studentName', 'department', 'marks', 'actions'];
  data = new MatTableDataSource<Student>([]);
  error = signal('');

  ngOnInit() { this.load(); }

  ngAfterViewInit() {
    this.data.paginator = this.paginator;
    this.data.sort = this.sort;
  }

  load() {
    this.service.getStudents().subscribe({
      next: (list) => { this.data.data = list; this.error.set(''); },
      error: (e) => this.error.set(errorText(e)),
    });
  }

  open(student?: Student) {
    this.dialog.open(StudentDialog, { data: student ?? null }).afterClosed().subscribe((result) => {
      if (!result) return;
      const request = student
        ? this.service.updateStudent(student.studentId!, result)
        : this.service.addStudent(result);
      request.subscribe({ next: () => this.load(), error: (e) => this.error.set(errorText(e)) });
    });
  }

  remove(s: Student) {
    if (!confirm(`Delete ${s.studentName}?`)) return;
    this.service.deleteStudent(s.studentId!).subscribe({
      next: () => this.load(),
      error: (e) => this.error.set(errorText(e)),
    });
  }
}
