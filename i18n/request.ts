import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({locale}) => {
  if (!['ar', 'en'].includes(locale)) {
    locale = 'ar';
  }
  return {
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
