import { computed, effect, Injectable, signal } from "@angular/core";
import { Task, TaskStatus } from "../model/task.model";

@Injectable({
  providedIn: 'root'
})
export class TaskService {
    private readonly STORAGE_KEY = 'Tasks'
    private tasks = signal<Task[]>(this.loadTasks());
    private taskStatus = signal<string[]>([TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE])

    todoTasks = computed(() => this.tasks().filter(task => task.status === TaskStatus.TODO));
    inProgressTasks = computed(() => this.tasks().filter(task => task.status === TaskStatus.IN_PROGRESS));
    doneTasks = computed(() => this.tasks().filter(task => task.status === TaskStatus.DONE));

    status = computed(() => this.taskStatus().map((title) => ({
        title,
        tasks: computed(() => this.getTaskByCategory(title))
    })))

    syncStorage = effect(() => {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks()));
    })

    addTask(title: string, desc: string) {
        const newTask = { 
            id: Date.now(), 
            title: title, 
            description: desc, 
            status: TaskStatus.TODO 
        };
        this.tasks.update((tasks) => [...tasks, newTask]);
    }
    moveTask(task: Task, status: string) {
        const updatedTask = { ...task, status };
        this.tasks.update(tasks => tasks.map((t) => t.id === task.id ? updatedTask : t));
    }
    removeTask(task: Task) {
        this.tasks.update(tasks => tasks.filter((t) => t.id !== task.id));
    }
    updateTask(task: Task, updates: Partial<Task>){
        this.tasks.update(tasks => tasks.map((t) => t.id === task.id ? {...t, ...updates} : t))
    }
    getTaskByCategory(status: string){
        return this.tasks().filter((task) => task.status === status);
    }

    private loadTasks(): Task[] {
        const savedTasks = localStorage.getItem(this.STORAGE_KEY);
        return savedTasks ? JSON.parse(savedTasks) : [];
    }
}