'use client';

import Link from 'next/link';
import {useCartStore} from '@/store/cart';
import {useLocale} from 'next-intl';

export function CartWidget({locale}: {locale: string}) {
  const {items} = useCartStore();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <Link
      href={`/${locale}/cart`}
      className="relative rounded-md border px-3 py-2 text-sm hover:bg-gray-50"
    >
      ?? <span className="ml-1">{count}</span>
    </Link>
  );
}
