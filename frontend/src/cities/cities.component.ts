import { Component } from '@angular/core';
import { City } from './city.model';
import { CityCardComponent } from './city-card/city-card.component';

// const city: City = {
//     "name": "Sydney",
//     "name_native": "Sydney",
//     "country": "Australia",
//     "continent": "Australia",
//     "latitude": "-33.865143",
//     "longitude": "151.209900",
//     "population": "5312000",
//     "founded": "1788",
//     "landmarks": [
//       "Sydney Opera House",
//       "Sydney Harbour Bridge",
//       "Queen Victoria Building"
//     ]
//   };

@Component({
  selector: 'app-cities',
  standalone: true,
  imports: [CityCardComponent],
  templateUrl: './cities.component.html',
})
export class CitiesComponent {
  city: City = {
    name: 'Sydney',
    name_native: 'Sydney',
    country: 'Australia',
    continent: 'Australia',
    latitude: '-33.865143',
    longitude: '151.209900',
    population: '5312000',
    founded: '1788',
    landmarks: ['Sydney Opera House', 'Sydney Harbour Bridge', 'Queen Victoria Building'],
    img_source:
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=800',
  };
  //   @Input() city!: City;

  //   formatPopulation(pop: string): string {
  //     const num = parseInt(pop);
  //     return (num / 1000000).toFixed(1) + ' Million';
  //   }
}
