import { Component } from '@angular/core';

@Component({
  selector: 'app-component10',
  templateUrl: './sports.component.html',
  styleUrls: ['./sports.component.scss']
})
export class Component10Component {
  title = 'Sports Information';
  sport = { name: 'Cricket', type: 'Outdoor' };

  players = ['Rohit', 'Virat', 'Bumrah', 'Gill'];

  matches = [
    { id: 1, team: 'India', opponent: 'Australia', result: 'Won' },
    { id: 2, team: 'India', opponent: 'England', result: 'Lost' },
    { id: 3, team: 'India', opponent: 'Pakistan', result: 'Won' }
  ];
}
