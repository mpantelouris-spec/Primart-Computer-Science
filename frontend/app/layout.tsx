import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Primart Computer Science',
  description: 'Learn computer science through play, creativity, and real-world projects.',
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
