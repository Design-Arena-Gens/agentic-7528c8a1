import {CartClient} from '@/components/cart/CartClient';
import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';

export default function CartPage({params}: {params: {locale: string}}) {
  setRequestLocale(params.locale);
  const t = useTranslations('cart');
  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">{t('title')}</h1>
      <CartClient />
    </section>
  );
}
