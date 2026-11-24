import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  notifications = signal<string[]>([]);

  addNotification(message: string): void {
    this.notifications.update((current) => [...current, message]);
  }

  clearNotifications(): void {
    this.notifications.set([]);
  }
}
