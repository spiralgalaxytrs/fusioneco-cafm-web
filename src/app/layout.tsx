import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://fusionaitechnologies.com'),
  title: {
    template: '%s | FusionEco — Smart CAFM & IoT Platform',
    default: 'FusionEco — Smart CAFM & IoT Platform for Middle East Enterprise',
  },
  description: 'Automate facility management with FusionEco CAFM platform — PPM scheduling, IoT energy monitoring, asset tracking, vendor management. Serving UAE, KSA, Qatar & GCC.',
  keywords: ['CAFM software', 'facility management software', 'CAFM UAE', 'CAFM Dubai', 'preventive maintenance', 'IoT energy management', 'smart building management', 'asset management', 'vendor management', 'facility management Middle East'],
  authors: [{ name: 'FusionEco', url: 'https://fusionaitechnologies.com' }],
  creator: 'Fusion AI Technologies',
  publisher: 'Fusion AI Technologies',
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
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    alternateLocale: 'ar_AE',
    url: 'https://fusionaitechnologies.com',
    siteName: 'FusionEco',
    title: 'FusionEco — Smart CAFM & IoT Platform for Middle East Enterprise',
    description: 'Automate facility management with FusionEco — PPM, IoT monitoring, asset & vendor management. Trusted by 50+ facilities across UAE, KSA & GCC.',
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'FusionEco CAFM Platform',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FusionEco — Smart CAFM & IoT Platform',
    description: 'Enterprise facility management platform for the Middle East. Automate maintenance, monitor energy, manage assets.',
    images: ['/og-image.jpg'],
  },
  other: {
    'geo.region': 'AE',
    'geo.placename': 'Dubai, UAE',
  },
  icons: {
    icon: '/fusion-eco-icon.png',
    shortcut: '/fusion-eco-icon.png',
    apple: '/fusion-eco-icon.png',
  },
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
