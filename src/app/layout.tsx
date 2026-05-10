import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Terra — Grow Your Business Organically',
  description:
    'Terra provides warm, intuitive tools to cultivate meaningful customer relationships. Trusted by 10,000+ mindful companies.',
  keywords: 'organic saas, project management, analytics, collaboration, terra',
  openGraph: {
    title: 'Terra — Grow Your Business Organically',
    description: 'Warm, intuitive tools to cultivate meaningful customer relationships.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
