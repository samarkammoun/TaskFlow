import { Component, computed, signal } from '@angular/core';
import { UserService } from '../../../../core/services/user.service.ts';
import { User } from '../../models/user.model';
import { USERS } from '../../data/user.data';
import { FormsModule } from '@angular/forms';
import { ProjectCard } from '../../../../project-card/project-card';
import { UserCard } from '../user-card/user-card';
import { UserProjectGroup } from '../user-project-group/user-project-group';
import { Project } from '../../../projects/models/project.model';
import { ProjectService } from '../../../../core/services/project.service';
import { EmptyState } from '../empty-state/empty-state';

@Component({
  imports: [FormsModule, UserCard, EmptyState],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList {
  constructor(
    private userService: UserService,
    private projectService: ProjectService,
  ) {
    this.userService.getUsers().subscribe((users) => {
      this.users.set(users);
    });

    this.projectService.getProjects().subscribe((projects) => {
      this.projects.set(projects);
    });
  }
  users = signal<User[]>([]);
  projects = signal<Project[]>([]);
  searchTerm = signal('');

  onUserSelected(user: User): void {
    console.log(user);
  }

  filteredUsers = computed(() => {
    const search = this.searchTerm().toLowerCase();
    return this.users().filter((user) => user.name.toLowerCase().includes(search));
  });
}
