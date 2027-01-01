export const siteName = 'Toolkit';

/** Set NEXT_PUBLIC_SITE_URL when deploying to another domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://toolkit-ashen-two.vercel.app'
).replace(/\/$/, '');
