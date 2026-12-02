import { Injectable, signal } from '@angular/core';

/** Estado único do menu mobile. */
@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly isOpen = signal(false);

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(): void {
    this.isOpen.update((v) => !v);
  }
}
