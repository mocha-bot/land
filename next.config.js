/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config');

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig = {
  i18n,
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  // Build-time public values (inlined into the client bundle). Read them via
  // src/config/runtime.ts. Never put secrets here.
  env: {
    SHOW_VERSION: process.env.SHOW_VERSION || '',
    COMMIT_HASH: process.env.COMMIT_HASH || 'local-0.0.1',
    BOT_INVITATION_URL:
      process.env.BOT_INVITATION_URL ||
      'https://discord.com/api/oauth2/authorize?client_id=987974524140146728&permissions=414465853504&scope=applications.commands%20bot',
    DOCS_URL: process.env.DOCS_URL || 'https://docs.mocha-bot.xyz/',
    DISCORD_SERVER_URL:
      process.env.DISCORD_SERVER_URL || 'https://discord.mocha-bot.xyz/',
    WALLET_ADDRESS: process.env.WALLET_ADDRESS || '0x0',
    API_BASE_URL: process.env.API_BASE_URL || 'https://api.mocha-bot.xyz',
    SUPPORT_URL:
      process.env.SUPPORT_URL || 'https://top.gg/bot/987974524140146728/vote',
    GITHUB_URL: process.env.GITHUB_URL || 'https://github.com/mocha-bot',
    PRODUCT_HUNT_URL:
      process.env.PRODUCT_HUNT_URL ||
      'https://www.producthunt.com/products/mocha-2',
    CREATE_ROOM_DOCS_URL:
      process.env.CREATE_ROOM_DOCS_URL ||
      'https://docs.mocha-bot.xyz/core/room#create',
    DASHBOARD_URL: process.env.DASHBOARD_URL || 'https://dash.mocha-bot.xyz',
    SSO_URL: process.env.SSO_URL || 'https://sso.mocha-bot.xyz',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
