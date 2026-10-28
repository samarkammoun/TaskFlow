import { Component, input } from '@angular/core';
import { Task } from '../features/projects/models/task.model';
import { DatePipe, NgClass } from '@angular/common';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { DeadlinePipe } from '../shared/pipes/deadline.pipe';
import { HighlightDirective } from '../shared/Directives/highlight.directive';
import { OverdueDirective } from '../shared/Directives/overdue.directive';
import { TooltipDirective } from '../shared/Directives/tooltip.directive';

@Component({
  imports: [
    DatePipe,
    TruncatePipe,
    DeadlinePipe,
    NgClass,
    HighlightDirective,
    OverdueDirective,
    TooltipDirective,
  ],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = input.required<Task[]>();
}
