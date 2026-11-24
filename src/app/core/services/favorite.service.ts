import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private favorites = signal<number[]>([]);

  count = signal(0);

  isFavorite(projectId: number): boolean {
    return this.favorites().includes(projectId);
  }

  toggle(projectId: number): void {
    this.favorites.update((currentFavorites) => {
      if (currentFavorites.includes(projectId)) {
        return currentFavorites.filter((id) => id !== projectId);
      }

      return [...currentFavorites, projectId];
    });

    this.count.set(this.favorites().length);
  }
}
