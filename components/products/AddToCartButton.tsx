'use client';

import {useCartStore} from '@/store/cart';
import {useTranslations} from 'next-intl';

export function AddToCartButton({id, price}: {id: string; price: number}) {
  const add = useCartStore((s) => s.add);
  const t = useTranslations('products');
  return (
    <button
      onClick={() => add({id, price})}
      className="w-full rounded-md bg-primary text-white px-4 py-2 hover:bg-primary-dark"
    >
      {t('addToCart')}
    </button>
  );
}
