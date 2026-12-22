import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFound } from './not-found';

describe('NotFound', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NotFound], providers: [provideRouter([])] }).compileComponents();
  });

  it('creates the component', () => {
    const fixture = TestBed.createComponent(NotFound);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
