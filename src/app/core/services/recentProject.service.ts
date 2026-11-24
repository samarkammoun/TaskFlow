import { Injectable, signal } from '@angular/core';
import { Project } from '../../features/projects/models/project.model';

@Injectable({
  providedIn: 'root',
})
export class RecentProjectsService {
  recentProjects = signal<Project[]>([]);

  addRecentProject(project: Project): void {
    this.recentProjects.update((current) => {
      const filtered = current.filter((p) => p.id !== project.id);

      return [project, ...filtered].slice(0, 5);
    });
  }
}
