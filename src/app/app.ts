import { Component } from '@angular/core';
import { TodoComponent } from './todo/todo';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [TodoComponent]
})
export class App {}

bootstrapApplication(App)
  .catch(err => console.error(err));
