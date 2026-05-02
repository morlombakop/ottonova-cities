import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';

import type { City } from './cities.model';

@Injectable({ providedIn: 'root' })
export class CityService {
  private readonly apiUrl = 'http://localhost:3000/api/cities';

  // Using httpResource to automatically fetch and expose a signal
  citiesResource = httpResource<City[]>(() => ({
    url: this.apiUrl,
    method: 'GET'
  }));
}