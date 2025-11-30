'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {LanguageSwitcher} from './LanguageSwitcher';
import {CartWidget} from './cart/CartWidget';

export function NavBar({locale}: {locale: string}) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const base = `/${locale}`;

  return (
    <nav className="flex items-center justify-between h-16 gap-4">
      <div className="flex items-center gap-6">
        <Link href={base} className="font-bold text-primary">
          Agentic
        </Link>
        <div className="hidden md:flex items-center gap-4 text-sm">
          <Link href={`${base}/products`} className="hover:text-primary">
            {t('products')}
          </Link>
          <Link href={`${base}/services`} className="hover:text-primary">
            {t('services')}
          </Link>
          <Link href={`${base}/about`} className="hover:text-primary">
            {t('about')}
          </Link>
          <Link href={`${base}/contact`} className="hover:text-primary">
            {t('contact')}
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <CartWidget locale={locale} />
        <LanguageSwitcher />
      </div>
    </nav>
  );
}
