import {
  celsiusToFahrenheit,
  displayTemp,
  displayWind,
  msToMph,
  unitSymbol,
  windUnitLabel,
} from '../unitConversion';

describe('unitConversion', () => {
  test('converts Celsius to Fahrenheit', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(25)).toBe(77);
  });

  test('converts meters per second to miles per hour', () => {
    expect(msToMph(1)).toBeCloseTo(2.23694, 5);
  });

  test('rounds display temperatures in metric and imperial units', () => {
    expect(displayTemp(21.4, 'metric')).toBe(21);
    expect(displayTemp(21.4, 'imperial')).toBe(71);
    expect(displayTemp(null, 'metric')).toBeNull();
  });

  test('rounds display wind in metric and imperial units', () => {
    expect(displayWind(4.3, 'metric')).toBe(4);
    expect(displayWind(4.3, 'imperial')).toBe(10);
    expect(displayWind(null, 'metric')).toBeNull();
  });

  test('returns unit labels and symbols', () => {
    expect(windUnitLabel('metric')).toBe('m/s');
    expect(windUnitLabel('imperial')).toBe('mph');
    expect(unitSymbol('metric')).toBe('C');
    expect(unitSymbol('imperial')).toBe('F');
  });
});
