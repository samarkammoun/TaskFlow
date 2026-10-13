import { Component, computed, input } from '@angular/core';
import { Project } from '../../../projects/models/project.model';
import { User } from '../../models/user.model';
import { TaskList } from '../../../../task-list/task-list';

@Component({
  imports: [TaskList],
  selector: 'app-user-project-group',
  styleUrl: './user-project-group.css',
  templateUrl: './user-project-group.html',
})
export class UserProjectGroup {
  user = input.required<User>();
  projects = input.required<Project[]>();

  groupedProjects = computed(() =>
    this.projects()
      .map((project) => ({
        project,
        tasks: project.tasks.filter((task) => task.assignedId === this.user().id),
      }))
      .filter((group) => group.tasks.length > 0),
  );
}
