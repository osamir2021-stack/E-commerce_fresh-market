import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toast = signal<ToastMessage | null>(null);
  private counter = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;

  show(text: string, type: ToastMessage['type'] = 'success'): void {
    this.counter += 1;
    this.toast.set({ id: this.counter, text, type });
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => this.toast.set(null), 2800);
  }

  dismiss(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.toast.set(null);
  }
}
