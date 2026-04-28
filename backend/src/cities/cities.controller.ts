import { Controller, Get } from '@nestjs/common';
import { CitiesService } from './cities.service';
import { City } from './cities.type';

@Controller('cities')
export class CitiesController {
  constructor(private readonly citiesService: CitiesService) {}

  @Get('')
  getCity(): City[] {
    return this.citiesService.getCities();
  }
}
