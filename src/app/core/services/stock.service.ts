import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Stock } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/stocks`;

  getStocks(): Observable<Stock[]> {
    return this.http.get<Stock[]>(this.apiUrl);
  }

  adjustStock(id: number, adjustment: number, reason: string): Observable<Stock> {
    return this.http.patch<Stock>(`${this.apiUrl}/${id}/adjust`, { adjustment, reason });
  }
}
