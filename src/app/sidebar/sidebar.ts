import { Component } from '@angular/core';
import { RecentProjectsService } from '../core/services/recentProject.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.html',
})
export class Sidebar {
  constructor(public recentProjectsService: RecentProjectsService) {}
}
