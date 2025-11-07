import { Component } from '@angular/core';

@Component({
  selector: 'app-fruits',
  templateUrl: './fruits.component.html',
  styleUrls: ['./fruits.component.scss']
})
export class FirstComponent{
  title: string = 'Welcome to Component 1';
  user = { name: 'Alice', age: 25 };

  fruits: Array<string> = ['Apple', 'Banana', 'Cherry', 'Mango'];

  students = [
    { id: 1, name: 'John', marks: 85 },
    { id: 2, name: 'Sara', marks: 90 },
    { id: 3, name: 'Raj', marks: 78 }
  ];
}
