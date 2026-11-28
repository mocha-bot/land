/**
 * Public, build-time configuration (formerly next/config publicRuntimeConfig,
 * which Next.js 16 removes). Values come from the `env` block in
 * next.config.js and are inlined at build time, so they are visible to every
 * visitor: never add secrets here.
 */
export const publicRuntimeConfig = {
  showVersion: process.env.SHOW_VERSION === 'TRUE',
  clientVersion: process.env.COMMIT_HASH as string,
  isProduction: process.env.NODE_ENV === 'production',
  botInvitationUrl: process.env.BOT_INVITATION_URL as string,
  docsUrl: process.env.DOCS_URL as string,
  discordServerUrl: process.env.DISCORD_SERVER_URL as string,
  walletAddress: process.env.WALLET_ADDRESS as string,
  apiBaseUrl: process.env.API_BASE_URL as string,
  supportUrl: process.env.SUPPORT_URL as string,
  githubUrl: process.env.GITHUB_URL as string,
  productHuntUrl: process.env.PRODUCT_HUNT_URL as string,
  createRoomDocsUrl: process.env.CREATE_ROOM_DOCS_URL as string,
  dashboardUrl: process.env.DASHBOARD_URL as string,
  ssoUrl: process.env.SSO_URL as string,
};
