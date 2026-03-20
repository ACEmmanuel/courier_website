import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MoreLife Tracking',
  description: 'Premium SaaS courier tracking solution.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-[#050505] text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
