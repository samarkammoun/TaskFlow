import { Component, input , output} from '@angular/core';
import { Project } from '../features/projects/models/project.model';
import { TaskList } from '../task-list/task-list';

@Component({
  imports: [TaskList],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCard {

  project = input.required<Project>();

  projectSelected = output<Project>();

  selectProject(): void {
    this.projectSelected.emit(this.project());
  }


}
