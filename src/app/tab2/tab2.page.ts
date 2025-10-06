import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../services/weather.service';

@Component({
  selector: 'app-tab2',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page implements OnInit {
  weather: any;

  constructor(private weatherSvc: WeatherService) {}

  ngOnInit() {
    this.weatherSvc.getWeatherRio().subscribe(res => {
      this.weather = res.current_weather;
    });
  }
}


