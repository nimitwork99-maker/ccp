import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = '/api';

  constructor(private http: HttpClient) { }

  getIoTSensors(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/IoTSensors`);
  }

  getSchedules(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/Schedules`);
  }

  getTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/Tasks`);
  }
}
