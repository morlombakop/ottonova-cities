import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from '../environments/environment';
import type { City } from './cities.model';

@Injectable({ providedIn: 'root' })
export class CityService {
  private readonly baseApiUrl = environment.apiUrl;

  citiesResource = httpResource<City[]>(() => ({
    url: `${this.baseApiUrl}/cities`,
    method: 'GET'
  }));
}