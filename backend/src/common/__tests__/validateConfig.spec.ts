import { IsNumber, IsString, MinLength } from 'class-validator';
import 'reflect-metadata';
import validateConfig from '../validateConfig';

class TestConfig {
  @IsString()
  @MinLength(5)
  API_KEY: string;

  @IsNumber()
  PORT: number;
}

describe('validateConfig', () => {
  it('should return the validated object when input is valid', () => {
    const validEnv = {
      API_KEY: 'secret123',
      PORT: '3000',
    };

    const result = validateConfig(validEnv, TestConfig);

    expect(result).toBeInstanceOf(TestConfig);
    expect(result.API_KEY).toBe('secret123');
    // Verifies enableImplicitConversion: true is working
    expect(result.PORT).toBe(3000);
  });

  it('should throw an error if validation fails', () => {
    const invalidEnv = {
      API_KEY: 'tiny',
      PORT: 'not-a-number',
    };

    expect(() => {
      validateConfig(invalidEnv, TestConfig);
    }).toThrow();
  });

  it('should throw an error if required properties are missing', () => {
    const incompleteEnv = {
      API_KEY: 'secret123',
      // PORT is missing
    };

    expect(() => {
      validateConfig(incompleteEnv, TestConfig);
    }).toThrow();
  });

  it('should handle extra properties by ignoring them (default behavior)', () => {
    const envWithExtra = {
      API_KEY: 'secret123',
      PORT: 3000,
      EXTRA_STUFF: 'ignore me',
    };

    const result = validateConfig(envWithExtra, TestConfig);

    expect(() => {
      validateConfig(envWithExtra, TestConfig);
    }).not.toThrow();
    expect(result.API_KEY).toBe('secret123');
  });
});
