import { Component, input } from '@angular/core';
import { Task } from '../features/projects/models/task.model';
import { TaskItem } from '../features/projects/components/task-item/task-item';

@Component({
  imports: [
    TaskItem,
  ],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input.required<Task[]>();
  showAssignee = input(true);
}
