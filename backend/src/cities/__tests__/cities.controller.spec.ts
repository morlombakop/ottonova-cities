import { Test, TestingModule } from '@nestjs/testing';
import { CitiesController } from '../cities.controller';
import { CitiesService } from '../cities.service';
import { City } from '../cities.type';

describe('CitiesController', () => {
  let controller: CitiesController;
  let service: CitiesService;

  const mockCities: City[] = [
    { name: 'New York' } as City,
    { name: 'Tokyo' } as City,
  ];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CitiesController],
      providers: [
        {
          provide: CitiesService,
          useValue: {
            getCities: jest.fn().mockReturnValue(mockCities),
          },
        },
      ],
    }).compile();

    controller = module.get<CitiesController>(CitiesController);
    service = module.get<CitiesService>(CitiesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getCity', () => {
    it('should return an array of cities', () => {
      const result = controller.getCity();

      expect(result).toEqual(mockCities);
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(service.getCities).toHaveBeenCalledTimes(1);
    });
  });
});
