import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { OrgSettings } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/settings/org`;

  getSettings(): Observable<OrgSettings> {
    return this.http.get<OrgSettings>(this.apiUrl);
  }

  updateSettings(settings: Partial<OrgSettings>): Observable<OrgSettings> {
    return this.http.put<OrgSettings>(this.apiUrl, settings);
  }
}
