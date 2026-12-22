import { Component, computed, inject, signal } from '@angular/core';
import { EVENTS } from '../../data/events';
import { Favorites } from '../../data/favorites';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
  private readonly favoriteStore = inject(Favorites);
  readonly events = signal(EVENTS);
  readonly categories = ['Tous', 'Atelier', 'Conférence', 'Rencontre', 'Sport'];
  readonly category = signal('Tous');
  readonly favorites = this.favoriteStore.ids;
  readonly favoriteCount = this.favoriteStore.count;
  readonly favoritesOnly = signal(false);
  readonly filteredEvents = computed(() => this.events().filter(event =>
    (this.category() === 'Tous' || event.category === this.category()) &&
    (!this.favoritesOnly() || this.favorites().includes(event.id))
  ));

  selectCategory(category: string) {
    this.category.set(category);
    this.favoritesOnly.set(false);
  }

  toggleFavorite(id: number) {
    this.favoriteStore.toggle(id);
  }

  showFavorites() {
    this.category.set('Tous');
    this.favoritesOnly.update(value => !value);
  }
}
