import { describe, expect, it } from '@jest/globals';

import { hasSessionHint } from './session';

describe('hasSessionHint', () => {
  it('is true when the is_logged_in cookie is set', () => {
    expect(hasSessionHint('auth_provider=DISCORD; is_logged_in=true')).toBe(
      true,
    );
  });

  it('is false when the cookie is missing', () => {
    expect(hasSessionHint('auth_provider=DISCORD')).toBe(false);
    expect(hasSessionHint('')).toBe(false);
  });

  it('is false when the cookie is not "true"', () => {
    expect(hasSessionHint('is_logged_in=false')).toBe(false);
    expect(hasSessionHint('not_is_logged_in=true')).toBe(false);
  });
});
