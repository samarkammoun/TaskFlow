import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../../features/projects/models/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  id = Math.random();

  private readonly apiUrl = 'http://localhost:3000/projects';

  projects = signal<Project[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    console.log('ProjectService créé :', this.id);
  }

  loadProjects(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<Project[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.projects.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erreur lors du chargement des projets.');
        this.loading.set(false);
        console.error(err);
      },
    });
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }
}
