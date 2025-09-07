import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskStatus } from './core/model/task.model';
import { Board } from './components/board/board';
import { TaskForm } from "./components/task-form/task-form";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Board, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly headTitle = signal<string>('Task Management')
}
