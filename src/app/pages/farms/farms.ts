import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FarmService } from '../../core/services/farm.service';
import { Farm } from '../../core/models/api.models';

@Component({
  selector: 'app-farms',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './farms.html',
  styleUrl: './farms.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FarmsComponent implements OnInit {
  private farmService = inject(FarmService);

  farms = signal<Farm[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadFarms();
  }

  loadFarms(): void {
    this.isLoading.set(true);
    this.farmService.getFarms().subscribe({
      next: (data) => {
        this.farms.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
