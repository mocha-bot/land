/**
 * The API sets a readable `is_logged_in=true` cookie on the shared cookie
 * domain next to the HttpOnly session cookies, with the same lifetime as the
 * access token (the dashboard reads it the same way). When it is missing,
 * `/user/me` would answer 401, so callers can skip the request and the
 * console error the browser logs for it.
 */
export function hasSessionHint(cookie?: string): boolean {
  const source =
    cookie ?? (typeof document === 'undefined' ? '' : document.cookie);

  return source.split(';').some((part) => part.trim() === 'is_logged_in=true');
}
