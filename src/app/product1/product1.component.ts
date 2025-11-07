import { Component } from '@angular/core';

@Component({
  selector: 'app-component1',
  templateUrl: './product1.component.html',
  styleUrls : [`./product1.component.scss`]
})
export class Products1Component {
  title = 'Component 2: Product Details';
  product = { name: 'Laptop', price: 55000 };

  colors :Array<string> = ['Red', 'Green', 'Blue', 'Yellow'];

  products = [
    { id: 1, name: 'Mouse', price: 500 },
    { id: 2, name: 'Keyboard', price: 1000 },
    { id: 3, name: 'Monitor', price: 7000 }
  ];
}
