import { ErrorHandler, inject, Injectable } from '@angular/core';
import { NotificationService } from './notification.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly notifications = inject(NotificationService);

  handleError(error: unknown): void {
    // 1. Keep the full stack trace in DevTools for debugging
    console.error('[GlobalErrorHandler]', error);

    // 2. Turn the error into a safe, user-facing message
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'An unexpected error occurred. Please try again.';

    // 3. Surface it in the UI via your NotificationService
    this.notifications.show(message, 'error');
  }
}
