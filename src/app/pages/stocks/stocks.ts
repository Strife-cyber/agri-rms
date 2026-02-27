import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StockService } from '../../core/services/stock.service';
import { Stock } from '../../core/models/api.models';

@Component({
  selector: 'app-stocks',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './stocks.html',
  styleUrl: './stocks.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StocksComponent implements OnInit {
  private stockService = inject(StockService);

  stocks = signal<Stock[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadStocks();
  }

  loadStocks(): void {
    this.isLoading.set(true);
    this.stockService.getStocks().subscribe({
      next: (data) => {
        this.stocks.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
