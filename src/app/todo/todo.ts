import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface TodoItem {
  id: number;
  title: string;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  imports: [CommonModule, FormsModule] // 👈 CommonModule ОБЯЗАТЕЛЕН
})
export class TodoComponent implements OnInit {

  tasks: string[] = [];
  newTask = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http
      .get<TodoItem[]>('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .subscribe({
        next: data => {
          this.tasks = data.map(t => t.title);
          console.log('Loaded tasks:', this.tasks);
        },
        error: err => console.error(err)
      });
  }

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push(this.newTask);
      this.newTask = '';
    }
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
