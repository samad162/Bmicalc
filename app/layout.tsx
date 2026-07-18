import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tiny-to-Tech Academy',
  description: 'A visual learning platform for Python, Java, OOP, and DSA.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
