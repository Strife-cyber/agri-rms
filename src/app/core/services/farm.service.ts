import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Farm, Plot } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class FarmService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getFarms(): Observable<Farm[]> {
    return this.http.get<Farm[]>(`${this.apiUrl}/farms`);
  }

  createFarm(farmData: any): Observable<Farm> {
    return this.http.post<Farm>(`${this.apiUrl}/farms`, farmData);
  }

  getPlots(farmId?: number, cultureType?: string): Observable<Plot[]> {
    let params = new HttpParams();
    if (farmId) params = params.set('farm_id', farmId.toString());
    if (cultureType) params = params.set('culture_type', cultureType);
    
    return this.http.get<Plot[]>(`${this.apiUrl}/plots`, { params });
  }
}
