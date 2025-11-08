import { Component } from '@angular/core';

@Component({
  selector: 'app-component9',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss']
})
export class Component9Component {
  title = 'Course Information';
  course = { name: 'Angular Development', duration: '3 Months' };

  topics = ['Components', 'Directives', 'Routing', 'Services'];

  courses = [
    { id: 1, name: 'HTML', duration: '1 Month' },
    { id: 2, name: 'CSS', duration: '1 Month' },
    { id: 3, name: 'JavaScript', duration: '2 Months' }
  ];
}
