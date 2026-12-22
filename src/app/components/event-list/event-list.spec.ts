import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventList } from './event-list';

describe('EventList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EventList], providers: [provideRouter([])] }).compileComponents();
  });

  it('creates the component', () => {
    const fixture = TestBed.createComponent(EventList);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('filters events and toggles favorites', () => {
    const fixture = TestBed.createComponent(EventList);
    const list = fixture.componentInstance;
    list.selectCategory('Atelier');
    expect(list.filteredEvents().length).toBe(2);
    list.toggleFavorite(1);
    expect(list.favoriteCount()).toBe(1);
    list.showFavorites();
    expect(list.filteredEvents().map(event => event.id)).toEqual([1]);
    list.toggleFavorite(1);
    expect(list.filteredEvents().length).toBe(0);
  });
});
