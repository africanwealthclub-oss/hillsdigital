import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hills Digital Institute | Practical Learning. Professional Growth. Greater Opportunities.',
  description:
    'Hills Digital Institute — practical, career-focused digital courses in Ghana: weekly modules, real instructors, marked assignments and verifiable certificates.',
  openGraph: {
    title: 'Hills Digital Institute',
    description: 'Practical Learning. Professional Growth. Greater Opportunities.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
