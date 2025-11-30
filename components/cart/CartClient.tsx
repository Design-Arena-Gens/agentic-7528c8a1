'use client';

import {useTranslations} from 'next-intl';
import {useCartStore} from '@/store/cart';
import {useMemo} from 'react';
import {useTranslations as useNames} from 'next-intl';

export function CartClient() {
  const t = useTranslations('cart');
  const names = useNames('productNames');
  const {items, clear, remove} = useCartStore();
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );
  if (items.length === 0) {
    return <p>{t('empty')}</p>;
  }
  return (
    <div className="space-y-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left">
            <th className="py-2">{t('item')}</th>
            <th className="py-2">{t('quantity')}</th>
            <th className="py-2">{t('subtotal')}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} className="border-t">
              <td className="py-2">{names(i.id)}</td>
              <td className="py-2">{i.quantity}</td>
              <td className="py-2">${(i.price * i.quantity).toFixed(2)}</td>
              <td className="py-2 text-right">
                <button
                  className="text-red-600 hover:underline"
                  onClick={() => remove(i.id)}
                >
                  ?
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between">
        <div className="font-semibold">
          {t('subtotal')}: ${subtotal.toFixed(2)}
        </div>
        <div className="flex gap-3">
          <button className="rounded-md border px-4 py-2" onClick={() => clear()}>
            Clear
          </button>
          <button className="rounded-md bg-primary text-white px-4 py-2 hover:bg-primary-dark">
            {t('checkout')}
          </button>
        </div>
      </div>
    </div>
  );
}
