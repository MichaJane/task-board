import { Component, inject, Input, signal, Signal } from '@angular/core';
import { TaskService } from '../../core/services/task.service';
import { Task, TaskStatus } from '../../core/model/task.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category-column',
  imports: [FormsModule],
  templateUrl: './category-column.html',
  styleUrl: './category-column.scss'
})
export class CategoryColumn {
  @Input() title = '';
  @Input() tasks!: Signal<Task[]>;
  
  readonly status = TaskStatus;
  editTitle = '';
  editDesc = '';

  editId = signal<number | null>(null);

  constructor(private taskService: TaskService){}

  move(task: Task, status: string) {
    this.taskService.moveTask(task, status);
  }

  remove(task: Task) {
    this.taskService.removeTask(task);
  }

  edit(task: Task){
    this.editId.set(task.id);
    this.editTitle = task.title;
    this.editDesc = task.description ?? '';
  }

  save(task: Task){
    this.taskService.updateTask(task, {
      title: this.editTitle,
      description: this.editDesc
    })
    this.editId.set(null);
  }

  cancel(){
    this.editId.set(null);
  }
}
