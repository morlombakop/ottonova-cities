import { Injectable } from '@nestjs/common';
import cities from './cities.json';
import type { City } from './cities.type';

@Injectable()
export class CitiesService {
  getCities(): City[] {
    return cities as City[];
  }
}
