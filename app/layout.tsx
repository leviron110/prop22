import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['300', '400'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://theresa-property.example.com'),
  title: 'Theresa Property LLP — A Premier Luxury Escape & Nature Retreat',
  description:
    'Theresa Property LLP is a premier luxury escape and nature retreat. Cinematic, serene, and deeply connected to nature.',
  openGraph: {
    title: 'Theresa Property LLP — A Premier Luxury Escape & Nature Retreat',
    description:
      'A premier luxury escape and nature retreat. Cinematic, serene, and deeply connected to nature.',
    images: [{ url: '/assets/images/hero/IMG_6778.PNG' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans bg-ink-deep text-sand-light antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
