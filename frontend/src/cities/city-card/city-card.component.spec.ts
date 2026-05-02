import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { By } from '@angular/platform-browser';

import type { City } from '../cities.model';
import { CityCardComponent } from './city-card.component';

describe('CityCardComponent', () => {
  let component: CityCardComponent;
  let fixture: ComponentFixture<CityCardComponent>;

  const mockCity: City = {
    name: 'Sydney',
    name_native: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    latitude: '33.8688',
    longitude: '151.2093',
    population: '5312000',
    founded: '1788',
    landmarks: ['Opera House', 'Harbour Bridge'],
    img_source: 'sydney.jpg',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CityCardComponent,
        MatCardModule,
        MatIconModule,
        MatButtonModule,
        MatChipsModule,
        MatDividerModule,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CityCardComponent);
    component = fixture.componentInstance;
    component.city = mockCity;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  //  --- Logic Tests ---

  it('should format population correctly (millions)', () => {
    // 5,312,000 should become "5.3 Million"
    const formatted = component.formatPopulation('5312000');
    expect(formatted).toBe('5.3 Million');
  });

  it('should handle zero or small populations', () => {
    const formatted = component.formatPopulation('500000');
    expect(formatted).toBe('0.5 Million');
  });

  // --- Template Rendering Tests ---

  it('should display the city name and country', () => {
    const debugElement = fixture.debugElement.query(By.css('h2'));
    const subText = fixture.debugElement.query(By.css('p.text-sm'));

    expect(debugElement.nativeElement.textContent).toContain(mockCity.name);
    expect(subText.nativeElement.textContent).toContain(mockCity.country);
    expect(subText.nativeElement.textContent).toContain(mockCity.continent);
  });

  it('should render the correct number of landmark chips', () => {
    const chips = fixture.debugElement.queryAll(By.css('mat-chip'));
    expect(chips.length).toBe(mockCity.landmarks.length);
    expect(chips[0].nativeElement.textContent).toContain('Opera House');
  });

  it('should set the image source correctly', () => {
    const img = fixture.debugElement.query(By.css('img')).nativeElement;
    expect(img.src).toContain(mockCity.img_source);
    expect(img.alt).toBe('Sydney');
  });

  it('should display the formatted population in the UI', () => {
    const populationSpan = fixture.debugElement.queryAll(By.css('span.text-lg'))[0];
    expect(populationSpan.nativeElement.textContent).toBe('5.3 Million');
  });
});
