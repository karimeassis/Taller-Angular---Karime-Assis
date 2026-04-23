import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie.model';
import { SeriesService } from '../series';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.html',
  styleUrl: './series-list.css'
})
export class SeriesList implements OnInit {
  series: Serie[] = [];
  selectedSerie?: Serie;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
      this.selectedSerie = this.series[0];
    });
  }

  onSelected(serie: Serie): void {
    this.selectedSerie = serie;
  }

  get averageSeasons(): number {
    if (this.series.length === 0) {
      return 0;
    }

    let total = 0;
    for (const serie of this.series) {
      total += serie.seasons;
    }

    return total / this.series.length;
  }
}
