import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  test('should generate linked list from values 1', () => {
    expect(generateLinkedList([1, 2, 3])).toStrictEqual({
      value: 1,
      next: {
        value: 2,
        next: {
          value: 3,
          next: {
            value: null,
            next: null,
          },
        },
      },
    });
  });

  test('should generate linked list from values 2', () => {
    const snapshot = `
{
  "next": {
    "next": {
      "next": {
        "next": null,
        "value": null,
      },
      "value": "var",
    },
    "value": "bar",
  },
  "value": "foo",
}
`;
    expect(generateLinkedList(['foo', 'bar', 'var'])).toMatchInlineSnapshot(
      snapshot,
    );
  });
});
