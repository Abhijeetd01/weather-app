import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './weather.html',
  styleUrls: ['./weather.css']
})
export class Weather {
  city: string = '';
  weatherData: any = null;
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  getWeather() {
    const trimmedCity = this.city.trim();
    if (!trimmedCity) {
      this.errorMessage = 'Please enter a city name.';
      this.weatherData = null;
      return;
    }

    const apiKey = 'cade3290655c993dc402582852aa3013'; // replace with your actual key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(trimmedCity)}&appid=${apiKey}&units=metric`;

    this.http.get(url).subscribe({
      next: (data: any) => {
        this.weatherData = data;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Could not fetch weather. Check city name or API key.';
        this.weatherData = null;
      }
    });
  }
}
