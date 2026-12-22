import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventDetails } from './event-details';

describe('EventDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EventDetails], providers: [provideRouter([])] }).compileComponents();
  });

  it('creates the component', () => {
    const fixture = TestBed.createComponent(EventDetails);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
