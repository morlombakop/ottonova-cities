import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { City } from '../cities.model';

@Component({
  selector: 'app-city-card',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatIconModule, 
    MatButtonModule, 
    MatChipsModule, 
    MatDividerModule
  ],
  templateUrl: './city-card.component.html'
})
export class CityCardComponent {
  @Input() city!: City;

  formatPopulation(pop: string): string {
    const num = parseInt(pop);
    return (num / 1000000).toFixed(1) + ' Million';
  }
}