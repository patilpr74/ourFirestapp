import { Component } from '@angular/core';

@Component({
  selector: 'app-component4',
  templateUrl: './carinfo.component.html',
  styleUrls: ['./carinfo.component.scss']
})
export class Component4Component {
  title = 'Car Information';
  car = { model: 'Honda City', year: 2023 };

  brands = ['Honda', 'Toyota', 'Hyundai', 'Ford'];

  cars = [
    { id: 1, brand: 'Honda', price: 1200000 },
    { id: 2, brand: 'Toyota', price: 1500000 },
    { id: 3, brand: 'Hyundai', price: 1000000 }
  ];
}
