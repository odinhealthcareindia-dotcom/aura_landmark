import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { siteConfig } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Real Estate Investments in the Himalayan Foothills`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [
    'Aura Landmark',
    'Biolexa',
    'Biolexa by Aura Landmark',
    'Aura Landmark Biolexa',
    'Kasauli real estate',
    'Himachal Pradesh property',
    'real estate investment India',
    'hill station property',
    'Solan plots',
    'institutional real estate',
    'Aura Landmark Kasauli'
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  formatDetection: { email: false, telephone: false, address: false },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Real Estate Investments in the Himalayan Foothills`,
    description: siteConfig.description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Premium Hill Station Real Estate`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Real Estate Investments`,
    description: siteConfig.description,
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  verification: {
    google: 'google-site-verification-code-here',
    other: {
      'facebook-domain-verification': 'facebook-domain-verification-code-here'
    }
  },
  category: 'Real Estate'
};

export const viewport: Viewport = {
  themeColor: '#0f1419',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: ['Biolexa', 'Biolexa by Aura Landmark'],
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    areaServed: { '@type': 'Country', name: 'India' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.address.floor}, ${siteConfig.address.plot}, ${siteConfig.address.building}, ${siteConfig.address.street}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.pin,
      addressCountry: 'IN'
    },
    brand: siteConfig.brands.map((b) => ({
      '@type': 'Brand',
      name: b.name,
      description: b.description
    })),
    subOrganization: siteConfig.brands.map((b) => ({
      '@type': 'Organization',
      name: b.name,
      parentOrganization: { '@type': 'Organization', name: siteConfig.legalName },
      description: b.description
    })),
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.youtube
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="canonical" href={siteConfig.url} />
        <meta name="geo.region" content="IN-HP" />
        <meta name="geo.placename" content="Kasauli, Solan" />
        <meta
          name="business:brand"
          content="Biolexa is a division of Aura Landmark"
        />
        <meta property="og:see_also" content="Biolexa by Aura Landmark" />
        <meta
          property="article:publisher"
          content="Aura Landmark (also operating as Biolexa)"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-ink-700 antialiased">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
