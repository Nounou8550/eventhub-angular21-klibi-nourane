import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Favorites {
  readonly ids = signal<number[]>([]);
  readonly count = computed(() => this.ids().length);

  toggle(id: number) {
    this.ids.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
  }
}
