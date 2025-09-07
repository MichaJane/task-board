import { Component, computed, inject, signal } from '@angular/core';
import { CategoryColumn } from '../category-column/category-column';
import { TaskService } from '../../core/services/task.service';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-board',
  imports: [CategoryColumn, TitleCasePipe],
  templateUrl: './board.html',
  styleUrl: './board.scss'
})
export class Board {
  taskService = inject(TaskService);
  columns = this.taskService.status;
}
