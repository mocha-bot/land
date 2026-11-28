/**
 * Headers for API calls made from the server (getStaticProps, sitemaps).
 *
 * Cloudflare answers requests from hosting IPs with a bot challenge, so
 * server-side calls to the API fail unless Cloudflare is told to let them
 * through. Set API_SSR_TOKEN (server-only, never NEXT_PUBLIC_) on the host
 * and add a Cloudflare rule that skips the challenge when the
 * `x-mocha-ssr` header matches it.
 */
export function serverApiHeaders(): Record<string, string> {
  const token = process.env.API_SSR_TOKEN;
  return token ? { 'x-mocha-ssr': token } : {};
}
