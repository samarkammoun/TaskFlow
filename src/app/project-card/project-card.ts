import { Component, computed, input, output } from '@angular/core';
import { Project } from '../features/projects/models/project.model';
import { TaskList } from '../task-list/task-list';
import { CurrencyPipe, DatePipe, DecimalPipe, KeyValuePipe, NgStyle, PercentPipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { FavoritesService } from '../core/services/favorite.service';
import { RecentProjectsService } from '../core/services/recentProject.service';

@Component({
  imports: [
    TaskList,
    UpperCasePipe,
    DatePipe,
    CurrencyPipe,
    DecimalPipe,
    SlicePipe,
    KeyValuePipe,
    NgStyle,
  ],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  constructor(
    protected favoritesService: FavoritesService,
    private recentProjectsService: RecentProjectsService,
  ) {}

  project = input.required<Project>();

  projectSelected = output<Project>();

  completedRate = computed(() => {
    const tasks = this.project().tasks;

    return tasks.length > 0
      ? tasks.filter((task) => task.status === 'Terminé').length / tasks.length
      : 0;
  });

  averageCost = computed(() => {
    const tasks = this.project().tasks;
    return tasks.length > 0 ? this.project().budget / tasks.length : 0;
  });

  tasksByPriority = computed(() => {
    const tasks = this.project().tasks;

    return {
      Basse: tasks.filter((task) => task.priority === 'Basse').length,
      Moyenne: tasks.filter((task) => task.priority === 'Moyenne').length,
      Haute: tasks.filter((task) => task.priority === 'Haute').length,
    };
  });

  selectProject(): void {
    this.recentProjectsService.addRecentProject(this.project());
    this.projectSelected.emit(this.project());
  }

  get barColor(): string {
    const rate = this.completedRate() * 100;
    if (rate < 34) {
      return '#ef4444';
    }
    if (rate <= 66) {
      return '#f59e0b';
    }
    return '#22c55e';
  }

  toggleFavorite(projectId: number): void {
    this.favoritesService.toggle(projectId);
  }

  isFavorite(projectId: number): boolean {
    return this.favoritesService.isFavorite(projectId);
  }
}
