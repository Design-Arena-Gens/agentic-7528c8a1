'use client';

import {useLocale} from 'next-intl';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  const other = locale === 'ar' ? 'en' : 'ar';
  const switchHref = `/${other}${pathname.replace(/^\/(ar|en)/, '') || ''}`;

  return (
    <Link
      href={switchHref}
      className="text-sm rounded-md border px-3 py-2 hover:bg-gray-50"
      prefetch={false}
    >
      {other.toUpperCase()}
    </Link>
  );
}
