import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/data/siteConfig';

export const metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: 'Televo IPTV — Best 4K IPTV Subscription | Buffer-Free Live TV & Sports',
    template: '%s',
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: 'Televo IPTV Technical Team', url: siteConfig.domain }],
  creator: 'Televo IPTV',
  publisher: 'Televo IPTV',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteConfig.domain,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.domain,
    siteName: 'Televo IPTV',
    title: 'Televo IPTV — Best 4K IPTV Subscription | Buffer-Free Live TV & Sports',
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.domain}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Televo IPTV - Premium 4K Ultra HD IPTV Service',
        type: 'image/jpeg',
      },
      {
        url: `${siteConfig.domain}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Televo IPTV - Premium 4K Ultra HD IPTV Service',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Televo IPTV — Best 4K IPTV Subscription | Buffer-Free Live TV & Sports',
    description: siteConfig.description,
    images: [`${siteConfig.domain}/og-image.jpg`],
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
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/logo-icon.svg', type: 'image/svg+xml' }
    ],
    apple: [
      { url: '/logo-icon.svg' }
    ],
  },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    legalName: siteConfig.name,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/logo.svg`,
    description: siteConfig.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: siteConfig.email,
      availableLanguage: ['English', 'Spanish'],
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.domain,
    description: siteConfig.description,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.domain}/logo.svg`,
      },
    },
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://translate.googleapis.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://translate.googleapis.com" />
        <link rel="preconnect" href="https://translate-pa.googleapis.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://translate-pa.googleapis.com" />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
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
