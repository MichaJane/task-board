# TaskBoard

This is a mini task management web app built with Angular. It aims to demonstrate CRUD, reactive state management using signals and data storage using localStorage.

## Features

- **Create Task**: Add Task with title and optional description.
- **Category Columns**: Tasks are organized into columns based on status (TODO,  INPROGRESS, DONE)
- **Move Tasks**: change status by buttons
- **Update Task**: Edit the title or description of an existing task.
- **Delete Tasks**: Remove Task/s from task board.
- **Browser Storage**: Tasks are saved in the browser's localStorage.

## Tech Stack

- Angular (with signals)
- TypeScript
- Bootstrap
- localStorage (client side data store)

## How to run app locally

1. Clone the repository and navigate to the project directory.
```
git clone https://github.com/MichaJane/task-board.git
cd task-board
```
2. Install dependencies.
```
npm install
```
3. Run the app.
```
ng serve
```
4. Open in browser: [http://localhost:4200/](http://localhost:4200/)
