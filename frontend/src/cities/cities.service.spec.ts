import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../environments/environment';
import { City } from './cities.model';
import { CityService } from './cities.service';

describe('CityService', () => {
  let service: CityService;
  let httpMock: HttpTestingController;

  const mockCities: City[] = [
    { name: 'New York' } as City,
    { name: 'London' } as City,
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CityService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(CityService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch cities and update the resource signal', async () => {
    expect(service.citiesResource.isLoading()).toBe(true);

    const req = httpMock.expectOne(`${environment.apiUrl}/cities`);
    expect(req.request.method).toBe('GET');

    req.flush(mockCities);

    await TestBed.runInInjectionContext(() => {
      return new Promise<void>((resolve) => {
        if (service.citiesResource.value() === mockCities) {
          resolve();
        } else {
          // Poll or wait for the microtask queue
          setTimeout(() => resolve(), 0);
        }
      });
    });

    expect(service.citiesResource.value()).toEqual(mockCities);
    expect(service.citiesResource.isLoading()).toBe(false);
  });

  it('should handle errors gracefully', () => {
    const req = httpMock.expectOne(`${environment.apiUrl}/cities`);
    req.error(new ProgressEvent('Network error'));

    expect(service.citiesResource.error()).toBeTruthy();
    expect(service.citiesResource.isLoading()).toBe(false);
  });
});