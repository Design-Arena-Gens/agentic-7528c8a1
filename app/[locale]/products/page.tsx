import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {products} from '@/data/products';
import {AddToCartButton} from '@/components/products/AddToCartButton';

export default function ProductsPage({params}: {params: {locale: string}}) {
  setRequestLocale(params.locale);
  const t = useTranslations('products');
  const names = useTranslations('productNames');
  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">{t('title')}</h1>
      {products.length === 0 ? (
        <p>{t('empty')}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.id} className="border rounded-lg p-4 flex flex-col">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{names(p.id)}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {t('price')}: ${p.price}
                </p>
              </div>
              <div className="mt-4">
                <AddToCartButton id={p.id} price={p.price} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
