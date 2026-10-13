import { Component, computed, signal } from '@angular/core';
import { PROJECTS } from '../features/projects/data/projects.data';
import { Project } from '../features/projects/models/project.model';
import { ProjectCard } from '../project-card/project-card';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../core/services/project.service';

@Component({
  imports: [ProjectCard, FormsModule],
  selector: 'app-project-list',
  styleUrl: './project-list.css',
  templateUrl: './project-list.html',
})
export class ProjectList {

  constructor(private projectService: ProjectService) {
    this.projectService.getProjects().subscribe((projects) => {
      this.projects.set(projects);
    });
  }
  projects = signal<Project[]>(PROJECTS);

  onProjectSelected(project: Project): void {
    console.log(project);
  }

  searchTerm = signal('');

  filteredProjects = computed(() => {
    const search = this.searchTerm().toLowerCase();
    return this.projects().filter((project) => project.name.toLowerCase().includes(search));
  });
}
