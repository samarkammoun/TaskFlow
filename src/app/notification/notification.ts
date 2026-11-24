import { Component } from '@angular/core';
import { NotificationService } from '../core/services/notification.service';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.html',
})
export class Notifications {
  constructor(public notificationService: NotificationService) {}
}
