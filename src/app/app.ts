// ng cores
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// services
import { Movieservice } from './services/movieservice';

// custom Components
import { AppStudent } from './app-student/app-student';
import { ListStudent } from './list-student/list-student';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppStudent, ListStudent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fav-movies');

  protected movieService = inject(Movieservice);
}
