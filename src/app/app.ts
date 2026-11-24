import { Component, signal } from '@angular/core';
import { ProjectList } from './project-list/project-list';
import { UserList } from './features/users/components/user-list/user-list';
import { ViewMode, ViewTuggle } from './view-tuggle/view-tuggle';
import { Sidebar } from './sidebar/sidebar';
import { Notifications } from './notification/notification';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectList, UserList, ViewTuggle, UserList, Sidebar, Notifications],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  activeView = signal<ViewMode>('task');
}
