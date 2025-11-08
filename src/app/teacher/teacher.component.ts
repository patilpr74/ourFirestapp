import { Component } from '@angular/core';

@Component({
  selector: 'app-component8',
  templateUrl: './teacher.component.html',
  styleUrls: ['./teacher.component.scss']
})
export class Component8Component {
  title = 'Teacher Information';
  teacher = { name: 'Mr. Sharma', subject: 'Mathematics' };

  classes = ['Class 8', 'Class 9', 'Class 10', 'Class 12'];

  teachers = [
    { id: 1, name: 'Mrs. Rina', subject: 'English' },
    { id: 2, name: 'Mr. Sharma', subject: 'Math' },
    { id: 3, name: 'Ms. Pooja', subject: 'Science' }
  ];
}
