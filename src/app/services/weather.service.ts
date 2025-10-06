import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  // Rio de Janeiro: latitude=-22.9068, longitude=-43.1729
  getWeatherRio(): Observable<any> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=-22.9068&longitude=-43.1729&current_weather=true&timezone=America/Sao_Paulo`;
    return this.http.get(url);
  }
}
