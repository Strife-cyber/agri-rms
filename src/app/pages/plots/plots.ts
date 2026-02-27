import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FarmService } from '../../core/services/farm.service';
import { Plot } from '../../core/models/api.models';

@Component({
  selector: 'app-plots',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './plots.html',
  styleUrl: './plots.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlotsComponent implements OnInit {
  private farmService = inject(FarmService);

  plots = signal<Plot[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadPlots();
  }

  loadPlots(): void {
    this.isLoading.set(true);
    this.farmService.getPlots().subscribe({
      next: (data) => {
        this.plots.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
