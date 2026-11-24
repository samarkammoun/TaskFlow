import { Component, computed, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProjectService } from '../../../../core/services/project.service';
import { User } from '../../models/user.model';

import { UserCard } from '../user-card/user-card';
import { EmptyState } from '../empty-state/empty-state';
import { UserService } from '../../../../core/services/user.service.ts';
import { Project } from '../../../projects/models/project.model';

@Component({
  imports: [FormsModule, UserCard, EmptyState],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList implements OnInit {
  constructor(
    protected userService: UserService,
    protected projectService: ProjectService,
  ) {}

  users = signal<User[]>([]);
  projects = signal<Project[]>([]);
  searchTerm = signal('');

  ngOnInit(): void {
    this.userService.loadUsers();
    this.projectService.loadProjects();
  }

  filteredUsers = computed(() => {
    const search = this.searchTerm().toLowerCase();

    return this.users().filter((user) => user.name.toLowerCase().includes(search));
  });

  onUserSelected(user: User): void {
    console.log(user);
  }
}
