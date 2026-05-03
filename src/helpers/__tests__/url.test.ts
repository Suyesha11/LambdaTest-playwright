import { describe, it, expect } from 'vitest';
import { buildRoute } from '../url';

describe('buildRoute', () => {
  it('builds the register route', () => {
    expect(buildRoute('register')).toBe('/index.php?route=account/register');
  });

  it('builds the register route', () => {
    expect(buildRoute('login')).toBe('/index.php?route=account/login');
  });

  it('builds the register route', () => {
    expect(buildRoute('account')).toBe('/index.php?route=account/account');
  });

  it('builds the register route', () => {
    expect(buildRoute('logout')).toBe('/index.php?route=account/logout');
  });
});
