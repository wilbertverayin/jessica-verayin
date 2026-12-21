import type {Metadata} from 'next';
import { Alegreya, Belleza } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const alegreya = Alegreya({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-alegreya' });
const belleza = Belleza({ subsets: ['latin'], weight: ['400'], variable: '--font-belleza' });

export const metadata: Metadata = {
  metadataBase: new URL('https://jessica-verayin.visibleclinic.com'),
  title: "Jessica Emil B. Compuesto, MD | Physician and Geologist",
  description: "Profile of Jessica Emil B. Compuesto, MD: licensed physician with Ophthalmology residency training and hospital and community healthcare experience.",
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: "Jessica Emil B. Compuesto, MD",
    title: "Jessica Emil B. Compuesto, MD | Physician and Geologist",
    description: "Profile of Jessica Emil B. Compuesto, MD: licensed physician with Ophthalmology residency training and hospital and community healthcare experience.",
    url: 'https://jessica-verayin.visibleclinic.com/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: "Profile page of Jessica Emil B. Compuesto, MD, Physician and Geologist" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Jessica Emil B. Compuesto, MD | Physician and Geologist",
    description: "Profile of Jessica Emil B. Compuesto, MD: licensed physician with Ophthalmology residency training and hospital and community healthcare experience.",
    images: ['/og-image.png'],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "url": "https://jessica-verayin.visibleclinic.com/",
  "name": "Jessica Emil B. Compuesto, MD | Physician and Geologist",
  "description": "Profile of Jessica Emil B. Compuesto, MD: licensed physician with Ophthalmology residency training and hospital and community healthcare experience.",
  "mainEntity": {
    "@type": "Person",
    "name": "Jessica Emil B. Compuesto, MD",
    "jobTitle": "Physician",
    "description": "Licensed physician with prior residency training in Ophthalmology, experienced in managing high-volume outpatient, emergency, and surgical cases, and in municipal health leadership.",
    "url": "https://jessica-verayin.visibleclinic.com/",
    "image": "https://jessica-verayin.visibleclinic.com/og-image.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${alegreya.variable} ${belleza.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
