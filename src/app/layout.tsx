import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Elaaj Ayurvedic | Healing Naturally, Living Holistically',
  description: 'Authentic Ayurvedic healing and holistic wellness hospital.',
  icons: {
    icon: '/favicon.png',
  },
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
