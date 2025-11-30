import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';

export default function AboutPage({params}: {params: {locale: string}}) {
  setRequestLocale(params.locale);
  const t = useTranslations('about');
  return (
    <section className="prose max-w-none">
      <h1 className="text-2xl font-bold mb-4">{t('title')}</h1>
      <p className="text-gray-700">{t('body')}</p>
    </section>
  );
}
