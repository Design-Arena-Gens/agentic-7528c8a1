import {useTranslations} from 'next-intl';
import Link from 'next/link';

export function Footer() {
  const t = useTranslations('footer');
  return (
    <div className="py-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>? {new Date().getFullYear()} Agentic</div>
      <div className="flex items-center gap-4">
        <Link href="https://vercel.com" target="_blank" className="hover:text-primary">
          {t('vercel')}
        </Link>
        <Link href="https://nextjs.org" target="_blank" className="hover:text-primary">
          {t('next')}
        </Link>
      </div>
    </div>
  );
}
