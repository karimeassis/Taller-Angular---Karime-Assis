import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { SeriesService } from './series/series';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: SeriesService,
          useValue: {
            getSeries: () =>
              of([
                {
                  id: 1,
                  name: 'Breaking Bad',
                  channel: 'AMC',
                  seasons: 5,
                  description: 'Test description',
                  webpage: 'https://example.com',
                  poster: 'https://example.com/poster.jpg',
                },
              ]),
          },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the series header', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('TV Series');
  });
});
