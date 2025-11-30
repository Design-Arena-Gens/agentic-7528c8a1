import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import Link from 'next/link';

export default function HomePage({params}: {params: {locale: string}}) {
  setRequestLocale(params.locale);
  const t = useTranslations('home');
  return (
    <section className="space-y-8">
      <div className="rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white p-8">
        <h1 className="text-3xl font-bold">{t('heroTitle')}</h1>
        <p className="mt-2 opacity-90">{t('heroSubtitle')}</p>
        <div className="mt-6 flex gap-3">
          <Link className="bg-white text-primary px-4 py-2 rounded-md font-medium" href="./products">
            {t('ctaShop')}
          </Link>
          <Link className="bg-black/20 hover:bg-black/30 px-4 py-2 rounded-md font-medium" href="./services">
            {t('ctaServices')}
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard title={t('features.quality.title')} desc={t('features.quality.desc')} />
        <FeatureCard title={t('features.delivery.title')} desc={t('features.delivery.desc')} />
        <FeatureCard title={t('features.support.title')} desc={t('features.support.desc')} />
      </div>
    </section>
  );
}

function FeatureCard({title, desc}: {title: string; desc: string}) {
  return (
    <div className="rounded-lg border p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-1">{desc}</p>
    </div>
  );
}
