import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/data/siteConfig';
import { pageSeo } from '@/data/seo';
import { graph, organizationLd, websiteLd } from '@/lib/jsonld';

export const metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: pageSeo['/'].title,
    template: '%s',
  },
  description: pageSeo['/'].description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: `${siteConfig.domain}/` }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.ogLocale,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Televo IPTV – premium 4K IPTV with 50,000+ live channels for the USA, Canada and Europe',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/logo-icon.png', type: 'image/png', sizes: '512x512' }],
    apple: [{ url: '/logo-icon.png', sizes: '512x512' }],
  },
  ...verificationMeta(),
};

/** Only emit verification tags that have a real code in data/siteConfig.js. */
function verificationMeta() {
  const { google, bing, yandex } = siteConfig.verification || {};
  if (!google && !bing && !yandex) return {};
  return {
    verification: {
      ...(google ? { google } : {}),
      ...(yandex ? { yandex } : {}),
      ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
    },
  };
}

export const viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://translate.googleapis.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://translate.googleapis.com" />
        <link rel="preconnect" href="https://translate-pa.googleapis.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://translate-pa.googleapis.com" />
        <JsonLd data={graph(organizationLd(), websiteLd())} />
      </head>
      <body className="bg-brand-bg text-brand-text min-h-screen flex flex-col antialiased selection:bg-brand-primary selection:text-brand-bg">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <LanguageSwitcher />
      </body>
    </html>
  );
}
