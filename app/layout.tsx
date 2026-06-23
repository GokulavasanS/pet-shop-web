import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Paws & Tails Chennai | Premium Pet Shop',
  description: 'Find Your Perfect Pet Companion in Chennai. Healthy, vet-checked puppies, kittens, birds, and fish.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="font-sans bg-[#F7F8FC] text-[#111827] antialiased selection:bg-[#2F80ED] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
