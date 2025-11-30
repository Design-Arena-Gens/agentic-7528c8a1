import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['ar', 'en'],
  defaultLocale: 'ar',
  localePrefix: 'always',
  localeDetection: true
});

export const config = {
  matcher: [
    '/',
    '/(ar|en)/:path*'
  ]
};
