import { describe, test, expect } from 'vitest';
import add from './add';

describe('add', () => {
  test('add', () => {
    expect(add(1, 2)).toBe(3);
  });
});
