import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Activity } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/activities`;

  getActivities(period?: string, type?: string, plotId?: string): Observable<Activity[]> {
    let params = new HttpParams();
    if (period) params = params.set('period', period);
    if (type) params = params.set('type', type);
    if (plotId) params = params.set('plot_id', plotId);
    
    return this.http.get<Activity[]>(this.apiUrl, { params });
  }

  logActivity(activityData: any): Observable<Activity> {
    return this.http.post<Activity>(this.apiUrl, activityData);
  }
}
