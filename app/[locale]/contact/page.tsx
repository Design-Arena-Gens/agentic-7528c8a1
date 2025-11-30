import {ContactForm} from '@/components/contact/ContactForm';
import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';

export default function ContactPage({params}: {params: {locale: string}}) {
  setRequestLocale(params.locale);
  const t = useTranslations('contact');
  return (
    <section className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">{t('title')}</h1>
      <ContactForm />
    </section>
  );
}
