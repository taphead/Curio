import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  imports: [],
  selector: 'app-toast-banner',
  styleUrl: './toast-banner.css',
  templateUrl: './toast-banner.html',
})
export class ToastBanner {
  protected readonly notifications = inject(NotificationService);
}
