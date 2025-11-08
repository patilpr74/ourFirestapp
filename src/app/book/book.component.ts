import { Component } from '@angular/core';

@Component({
  selector: 'app-component6',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.scss']
})
export class Component6Component {
  title = 'Book Information';
  book = { title: 'Angular Essentials', author: 'John Doe' };

  genres = ['Fiction', 'Technology', 'Science', 'History'];

  books = [
    { id: 1, title: 'Angular 16 Basics', price: 599 },
    { id: 2, title: 'JavaScript Mastery', price: 699 },
    { id: 3, title: 'HTML & CSS Guide', price: 499 }
  ];
}
