import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskForm {
  private taskService = inject(TaskService);
  title = '';
  desc = '';

  addTask() {
    if (this.title === '') return;
    this.taskService.addTask(this.title, this.desc);
    this.title = '';
    this.desc = '';
  }
}
