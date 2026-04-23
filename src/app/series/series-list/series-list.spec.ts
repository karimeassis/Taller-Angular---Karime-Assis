import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { SeriesList } from './series-list';
import { SeriesService } from '../series';

describe('SeriesList', () => {
  let component: SeriesList;
  let fixture: ComponentFixture<SeriesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeriesList],
      providers: [
        {
          provide: SeriesService,
          useValue: {
            getSeries: () => of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SeriesList);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
