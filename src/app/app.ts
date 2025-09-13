import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';       // correct import
import { RouterModule } from '@angular/router';       // correct import
import { Weather } from './weather/weather';         // your Weather component

@Component({
  selector: 'app-root',
  standalone: true,                    // required for standalone component
  imports: [CommonModule, RouterModule, Weather],  // import modules & child component
  templateUrl: './app.html',
  styleUrls: ['./app.css']             // note: styleUrls (plural)
})
export class App {
  protected readonly title = signal('weather-app');
}
