import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  text: string;
  type: 'error' | 'info' | 'success';
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly _toast = signal<ToastMessage | null>(null);
  readonly toast = this._toast.asReadonly();

  private dismissTimer: ReturnType<typeof setTimeout> | null = null;

  show(text: string, type: ToastMessage['type'] = 'info', durationMs = 4500): void {
    this._toast.set({ text, type });

    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
    }

    this.dismissTimer = setTimeout(() => {
      this._toast.set(null);
      this.dismissTimer = null;
    }, durationMs);
  }

  dismiss(): void {
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
      this.dismissTimer = null;
    }
    this._toast.set(null);
  }
}
