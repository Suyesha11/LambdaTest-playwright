import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getEnv } from '../env';

describe('getEnv', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('returns the value when variable is set', () => {
    process.env.MY_TEST_VAR = 'hello';
    expect(getEnv('MY_TEST_VAR')).toBe('hello');
  });

  it('throws when variable is undefined', () => {
    delete process.env.MY_TEST_VAR;
    expect(() => getEnv('MY_TEST_VAR')).toThrow(
      'Missing required environment variable: MY_TEST_VAR',
    );
  });

  it('throws when variable is empty string', () => {
    process.env.MY_TEST_VAR = '';
    expect(() => getEnv('MY_TEST_VAR')).toThrow(
      'Missing required environment variable: MY_TEST_VAR',
    );
  });

  it('throws when variable is white space only', () => {
    process.env.MY_TEST_VAR = '   ';
    expect(() => getEnv('MY_TEST_VAR')).toThrow(
      'Missing required environment variable: MY_TEST_VAR',
    );
  });
});
