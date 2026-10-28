import { Component, computed, input, output } from '@angular/core';
import { User } from '../../models/user.model';
import { TaskList } from '../../../../task-list/task-list';
import { Task } from '../../../projects/models/task.model';
import { ProjectCard } from '../../../../project-card/project-card';
import { UserService } from '../../../../core/services/user.service.ts';
import { Project } from '../../../projects/models/project.model';
import { UserProjectGroup } from '../user-project-group/user-project-group';
import { EmptyState } from '../empty-state/empty-state';
import { LowerCasePipe, NgClass, NgStyle, TitleCasePipe } from '@angular/common';
import { InitialsPipe } from '../../../../shared/pipes/initial.pipe';

@Component({
  imports: [
    UserProjectGroup,
    EmptyState,
    TitleCasePipe,
    LowerCasePipe,
    InitialsPipe,
    NgClass,
    NgStyle,
  ],
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
})
export class UserCard {
  user = input.required<User>();
  projects = input.required<Project[]>();

  userSelected = output<User>();

  selectUser(): void {
    this.userSelected.emit(this.user());
  }

  allUserTasks = computed(() =>
    this.projects().flatMap((project) =>
      project.tasks.filter((task) => task.assignedId === this.user().id),
    ),
  );

  pendingCount = computed(
    () => this.allUserTasks().filter((task) => task.status === 'En attente').length,
  );

  inProgressCount = computed(
    () => this.allUserTasks().filter((task) => task.status === 'En cours').length,
  );

  completedCount = computed(
    () => this.allUserTasks().filter((task) => task.status === 'Terminé').length,
  );

  roleColors: Record<string, string> = {
    Admin: '#7c3aed',
    Manager: '#2563eb',
    User: '#16a34a',
  };

  get avatarColor(): string {
    return this.roleColors[this.user().role] ?? '#6b7280';
  }
}
