import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventCard } from './event-card';
import { EVENTS } from '../../data/events';

describe('EventCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EventCard], providers: [provideRouter([])] }).compileComponents();
  });

  it('creates the component', () => {
    const fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', EVENTS[0]);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
