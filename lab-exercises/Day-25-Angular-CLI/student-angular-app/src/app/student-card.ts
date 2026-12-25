import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component,
  DoCheck, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Student } from './student.service';

@Component({
  selector: 'app-student-card',
  template: `
    <div style="border:1px solid #999; padding:8px; margin:8px">
      <strong>{{ student.studentName }}</strong> - {{ student.department }}
      <button (click)="selected.emit(student)">Select</button>
    </div>`,
})
export class StudentCard implements OnChanges, OnInit, DoCheck, AfterContentInit,
    AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() student!: Student;
  @Output() selected = new EventEmitter<Student>();

  ngOnChanges(changes: SimpleChanges) { console.log('ngOnChanges', changes); }
  ngOnInit() { console.log('ngOnInit'); }
  ngDoCheck() { console.log('ngDoCheck'); }
  ngAfterContentInit() { console.log('ngAfterContentInit'); }
  ngAfterContentChecked() { console.log('ngAfterContentChecked'); }
  ngAfterViewInit() { console.log('ngAfterViewInit'); }
  ngAfterViewChecked() { console.log('ngAfterViewChecked'); }
  ngOnDestroy() { console.log('ngOnDestroy'); }
}
