import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { wishItem } from '../shared/models/wishItems';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wishList');
  items = signal<wishItem[]>( [
    new wishItem('to learn angular'),
    new wishItem('get tea',true),
    new wishItem('get new car')
  ])
}
