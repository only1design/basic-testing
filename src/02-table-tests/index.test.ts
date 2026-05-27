import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 2, b: 8, action: Action.Add, expected: 10 },
  { a: 2, b: 8, action: Action.Subtract, expected: -6 },
  { a: 2, b: 8, action: Action.Multiply, expected: 16 },
  { a: 8, b: 2, action: Action.Divide, expected: 4 },
  { a: 8, b: 2, action: Action.Exponentiate, expected: 64 },
  { a: 8, b: 2, action: 'Invalid lorem' as Action, expected: null },
  { a: '8', b: '2', action: Action.Exponentiate, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should return $expected for $a $action $b',
    ({ a, b, expected, action }) => {
      expect(simpleCalculator({ a, b, action })).toEqual(expected);
    },
  );
});
