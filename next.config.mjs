export default {
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  logging: { serverFunctions: false }, // it would print passwords in the terminal during development
  async headers() {
    return [
      { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
      { source: '/(img|fonts|og)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
    ];
  },
};
