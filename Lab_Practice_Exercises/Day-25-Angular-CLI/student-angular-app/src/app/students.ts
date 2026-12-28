import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, NgClass, NgFor, NgIf, NgStyle,
  NgSwitch, NgSwitchCase, NgSwitchDefault, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Student, StudentService, errorText } from './student.service';
import { StudentCard } from './student-card';

@Component({
  selector: 'app-students',
  imports: [CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, NgClass, NgFor, NgIf, NgStyle,
    NgSwitch, NgSwitchCase, NgSwitchDefault, UpperCasePipe, FormsModule, RouterLink, StudentCard],
  template: `
    <h2>Students</h2>
    <p>Date: {{ today | date:'mediumDate' }} | Fee: {{ 25000 | currency:'INR' }}</p>
    @if (loading()) { <p>Loading...</p> }
    @if (error()) { <p style="color:red">{{ error() }}</p> }

    <label>Department:
      <select [ngModel]="department()" (ngModelChange)="department.set($event)">
        <option value="">All</option><option>CSE</option><option>ECE</option><option>IT</option>
      </select>
    </label>

    @for (s of filtered(); track s.studentId) {
      <p [ngClass]="{ 'fail': s.marks < 40 }" [ngStyle]="{ 'font-weight': s.marks >= 75 ? 'bold' : 'normal' }">
        <a [routerLink]="['/students', s.studentId]">{{ s.studentName | uppercase }}</a>
        | {{ s.email | lowercase }} | {{ s.marks | number:'1.1-1' }} |
        @switch (s.department) {
          @case ('CSE') { <span>Computer Science</span> }
          @case ('ECE') { <span>Electronics</span> }
          @default { <span>Other</span> }
        }
      </p>
    } @empty { <p>No students found.</p> }

    <h3>Traditional directives</h3>
    <p *ngIf="filtered().length > 0">Total: {{ filtered().length }}</p>
    <div *ngFor="let s of filtered()" [ngSwitch]="s.department">
      {{ s.studentName }}:
      <span *ngSwitchCase="'CSE'">CSE block</span>
      <span *ngSwitchDefault>Main block</span>
    </div>

    <h3>Parent and child components</h3>
    <button (click)="showCards.set(!showCards())">Show or hide cards</button>
    @if (showCards()) {
      @for (s of filtered(); track s.studentId) {
        <app-student-card [student]="s" (selected)="chosen.set($event)" />
      }
    }
    @if (chosen(); as c) { <p>Selected in parent: {{ c.studentName }}</p> }
  `,
  styles: `.fail { color: red; }`,
})
export class Students implements OnInit, OnDestroy {
  private service = inject(StudentService);
  private sub?: Subscription;
  today = new Date();
  students = signal<Student[]>([]);
  department = signal('');
  loading = signal(true);
  error = signal('');
  showCards = signal(true);
  chosen = signal<Student | null>(null);

  filtered() {
    return this.students().filter((s) => !this.department() || s.department === this.department());
  }

  ngOnInit() {
    this.sub = this.service.getStudents().subscribe({
      next: (data) => { this.students.set(data); this.loading.set(false); },
      error: (e) => { this.error.set(errorText(e)); this.loading.set(false); },
    });
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }
}
