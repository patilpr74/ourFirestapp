import { Component } from '@angular/core';

@Component({
  selector: 'app-component3',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class Component3Component {
  title = 'Employee Information';
  employee = { name: 'Ravi Kumar', position: 'Developer' };

  departments:Array<string> = ['HR', 'Finance', 'IT', 'Sales'];

  employees = [
    { id: 1, name: 'Amit', salary: 45000 },
    { id: 2, name: 'Neha', salary: 50000 },
    { id: 3, name: 'Vijay', salary: 60000 }
  ];
}
