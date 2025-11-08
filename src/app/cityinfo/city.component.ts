import { Component } from '@angular/core';

@Component({
  selector: 'app-component5',
  templateUrl: './city.component.html',
  styleUrls: ['./city.component.scss']
})
export class Component5Component {
  title = 'City Information';
  city = { name: 'Pune', population: 7000000 };

  cities = ['Pune', 'Mumbai', 'Delhi', 'Bangalore'];

  cityData = [
    { id: 1, name: 'Pune', state: 'Maharashtra' },
    { id: 2, name: 'Delhi', state: 'Delhi' },
    { id: 3, name: 'Chennai', state: 'Tamil Nadu' }
  ];
}
