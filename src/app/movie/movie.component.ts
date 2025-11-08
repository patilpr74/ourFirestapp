import { Component } from '@angular/core';

@Component({
  selector: 'app-component7',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss']
})
export class Component7Component {
  title = 'Movie Information';
  movie = { title: 'Inception', rating: 9.0 };

  categories = ['Action', 'Drama', 'Comedy', 'Thriller'];

  movies = [
    { id: 1, title: 'Interstellar', rating: 8.5 },
    { id: 2, title: 'Inception', rating: 9.0 },
    { id: 3, title: 'Avatar', rating: 8.0 }
  ];
}
