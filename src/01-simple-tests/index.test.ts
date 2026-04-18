import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 8, action: Action.Add })).toEqual(10);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 8, action: Action.Subtract })).toEqual(
      -6,
    );
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 8, action: Action.Multiply })).toEqual(
      16,
    );
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 8, b: 2, action: Action.Divide })).toEqual(4);
  });

  test('should exponentiate two numbers', () => {
    expect(
      simpleCalculator({ a: 8, b: 2, action: Action.Exponentiate }),
    ).toEqual(64);
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 8, b: 2, action: 'Invalid lorem' })).toEqual(
      null,
    );
  });

  test('should return null for invalid arguments', () => {
    expect(
      simpleCalculator({ a: '8', b: '2', action: Action.Exponentiate }),
    ).toEqual(null);
  });
});
