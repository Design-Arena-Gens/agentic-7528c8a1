import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import '../globals.css';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ReactNode} from 'react';
import {NavBar} from '@/components/NavBar';
import {Footer} from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Agentic Commerce & Industrial',
  description: 'Multilingual commercial & industrial web app'
};

export function generateStaticParams() {
  return [{locale: 'ar'}, {locale: 'en'}];
}

export default async function RootLayout({
  children,
  params
}: {
  children: ReactNode;
  params: {locale: string};
}) {
  const {locale} = params;
  if (!['ar', 'en'].includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <header className="border-b bg-white/60 backdrop-blur">
            <div className="container-page">
              <NavBar locale={locale} />
            </div>
          </header>
          <main className="flex-1">
            <div className="container-page py-8">{children}</div>
          </main>
          <footer className="border-t">
            <div className="container-page">
              <Footer />
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
