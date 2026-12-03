import { Component, computed, signal } from '@angular/core';
import { PROJECTS } from '../features/projects/data/projects.data';
import { Project } from '../features/projects/models/project.model';
import { ProjectCard } from '../project-card/project-card';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../core/services/project.service';
import { FavoritesService } from '../core/services/favorite.service';
import { NotificationService } from '../core/services/notification.service';
import {
  ProjectForm,
  ProjectFormValue,
} from '../features/projects/components/project-form/project-form';

@Component({
  imports: [ProjectCard, FormsModule, ProjectForm],
  selector: 'app-project-list',
  styleUrl: './project-list.css',
  templateUrl: './project-list.html',
})
export class ProjectList {
  constructor(
    protected projectService: ProjectService,
    protected favoritesService: FavoritesService,
    public notificationService: NotificationService,
  ) {
    this.projectService.getProjects().subscribe((projects) => {
      this.projects.set(projects);
    });
  }

  projects = signal<Project[]>(PROJECTS);

  // Projet actuellement sélectionné pour modification
  selectedProject = signal<Project | null>(null);

  searchTerm = signal('');

  filteredProjects = computed(() => {
    const search = this.searchTerm().toLowerCase();

    return this.projects().filter((project) => project.name.toLowerCase().includes(search));
  });

  ngOnInit(): void {
    this.projectService.loadProjects();
  }

  // Sélectionner un projet à modifier
  onProjectSelected(project: Project): void {
    this.selectedProject.set(project);
  }

  // Recevoir les données du formulaire
  handleProjectSubmit(data: ProjectFormValue): void {
    console.log('Données reçues du formulaire :', data);

    if (this.selectedProject()) {
      console.log('Mode modification');
      // Nous ajouterons ici l'appel au service de modification.
    } else {
      console.log('Mode création');
      // Nous ajouterons ici l'appel au service de création.
    }

    // Réinitialiser le mode modification
    this.selectedProject.set(null);
  }
}
