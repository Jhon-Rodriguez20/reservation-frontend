import { Injectable, signal } from '@angular/core';

export type ToastVariant = 'error' | 'info';

export interface ToastState {
  message: string;
  variant: ToastVariant;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly state = signal<ToastState | null>(null);

  private dismissTimer: ReturnType<typeof setTimeout> | null = null;

  showError(message: string, durationMs = 7000): void {
    this.show({ message, variant: 'error' }, durationMs);
  }

  showInfo(message: string, durationMs = 5000): void {
    this.show({ message, variant: 'info' }, durationMs);
  }

  private show(payload: ToastState, durationMs: number): void {
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
      this.dismissTimer = null;
    }
    this.state.set(payload);
    this.dismissTimer = setTimeout(() => this.dismiss(), durationMs);
  }

  dismiss(): void {
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
      this.dismissTimer = null;
    }
    this.state.set(null);
  }
}
