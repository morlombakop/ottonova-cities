import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { CityService } from './cities.service';
import { CityCardComponent } from './city-card/city-card.component';

@Component({
  selector: 'app-cities',
  standalone: true,
  imports: [CommonModule, CityCardComponent, MatProgressSpinnerModule ],
  templateUrl: './cities.component.html',
})
export class CitiesComponent {
  protected cityService = inject(CityService);
}
