import { Component, input } from '@angular/core';
import { Task } from '../../models/task.model';
import { HighlightDirective } from '../../../../shared/Directives/highlight.directive';
import { DatePipe, NgClass } from '@angular/common';
import { DeadlinePipe } from '../../../../shared/pipes/deadline.pipe';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';
import { OverdueDirective } from '../../../../shared/Directives/overdue.directive';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [
    HighlightDirective,
    NgClass,
    DatePipe,
    DeadlinePipe,
    TruncatePipe,
    OverdueDirective,
  ],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  task = input.required<Task>();
  showAssignee = input(false);
}
