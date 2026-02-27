import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { DashboardStats, AIForecast, ReportPerformance } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/dashboard/stats`);
  }

  getYieldForecast(plotId: string, culture: string): Observable<AIForecast> {
    let params = new HttpParams().set('plot_id', plotId).set('culture', culture);
    return this.http.get<AIForecast>(`${this.apiUrl}/ai/forecast/yield`, { params });
  }

  getPerformanceReports(): Observable<ReportPerformance[]> {
    return this.http.get<ReportPerformance[]>(`${this.apiUrl}/reports/performance`);
  }
}
