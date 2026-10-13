import { Component, input, output } from '@angular/core';

export type ViewMode = 'task' | 'user';

@Component({
  selector: 'app-view-toggle',
  templateUrl: './view-tuggle.html',
  styleUrl: './view-tuggle.css',
})
export class ViewTuggle {
  activeView = input.required<ViewMode>();

  viewChange = output<ViewMode>();

  selectView(view: ViewMode): void {
    this.viewChange.emit(view);
  }
}
