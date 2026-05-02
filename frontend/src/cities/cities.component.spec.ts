import { ResourceStatus, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { By } from '@angular/platform-browser';
import { CitiesComponent } from './cities.component';
import { CityService } from './cities.service';
import { CityCardComponent } from './city-card/city-card.component';

describe('CitiesComponent', () => {
  let component: CitiesComponent;
  let fixture: ComponentFixture<CitiesComponent>;
  let mockCityService: any;

  // Helper to create a mock resource state
  const createMockResource = (status: ResourceStatus, value: any = null, error: any = null) => ({
    status: signal(status),
    value: signal(value),
    error: signal(error),
  });

  beforeEach(async () => {
    // We create a spy object for the service
    mockCityService = {
      // Default state: success with empty array
      citiesResource: createMockResource('resolved', [])
    };

    await TestBed.configureTestingModule({
      imports: [
        CitiesComponent, 
        MatProgressSpinnerModule, 
        CityCardComponent
      ],
      providers: [
        { provide: CityService, useValue: mockCityService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CitiesComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show spinner when status is loading', () => {
    // Update mock to loading state
    mockCityService.citiesResource = createMockResource('loading');
    fixture.detectChanges();

    const spinner = fixture.debugElement.query(By.css('mat-spinner'));
    expect(spinner).toBeTruthy();
  });

  it('should show error message when resource fails', () => {
    mockCityService.citiesResource = createMockResource('error', 'API Error', new Error('API Error'));
    fixture.detectChanges();

    const errorDiv = fixture.debugElement.query(By.css('.text-red-500'));
    expect(errorDiv).toBeTruthy();
    expect(errorDiv.nativeElement.textContent).toContain('Failed to load cities');
  });

  it('should render a list of app-city-card components when data is loaded', () => {
    const mockData = [
      { name: 'London', country: 'UK' },
      { name: 'Paris', country: 'France' }
    ];
    
    mockCityService.citiesResource = createMockResource('resolved', mockData);
    fixture.detectChanges();

    const cards = fixture.debugElement.queryAll(By.directive(CityCardComponent));
    expect(cards.length).toBe(2);
    expect(cards[0].componentInstance.city.name).toBe('London');
  });

  it('should show empty state message when no cities are returned', () => {
    mockCityService.citiesResource = createMockResource('resolved', []);
    fixture.detectChanges();

    const emptyMsg = fixture.debugElement.query(By.css('.col-span-full'));
    expect(emptyMsg.nativeElement.textContent).toContain('No cities found');
  });
});