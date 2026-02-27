import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../../core/services/analytics.service';
import { AIForecast } from '../../core/models/api.models';

@Component({
  selector: 'app-ai-forecast',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ai-forecast.html',
  styleUrl: './ai-forecast.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiForecastComponent implements OnInit {
  private analyticsService = inject(AnalyticsService);

  forecast = signal<AIForecast | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadForecast();
  }

  loadForecast(): void {
    this.isLoading.set(true);
    // Hardcoded for demo/initial load, usually selected from a list
    this.analyticsService.getYieldForecast('Nord-B4', 'Blé').subscribe({
      next: (data) => {
        this.forecast.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
