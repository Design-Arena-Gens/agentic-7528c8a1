import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {services} from '@/data/services';

export default function ServicesPage({params}: {params: {locale: string}}) {
  setRequestLocale(params.locale);
  const t = useTranslations('services');
  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">{t('title')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.id} className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg">{t(`${s.id}.title`)}</h3>
            <p className="text-sm text-gray-600 mt-1">{t(`${s.id}.desc`)}</p>
            <button className="mt-4 rounded-md bg-primary text-white px-4 py-2 hover:bg-primary-dark">
              {t('cta')}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
