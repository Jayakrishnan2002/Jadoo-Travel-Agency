// app/layout.tsx

import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Jadoo — Travel, Enjoy & Live',
  description: 'Best travel destinations around the world',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}