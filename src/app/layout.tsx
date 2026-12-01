import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AnimatedBackground from '@/components/AnimatedBackground'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rahul Kumar Gupta | Software Engineer',
  description: 'Portfolio of Rahul Kumar Gupta, Software Engineer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-transparent text-gray-100 antialiased`}>
        
        {/* NEW FUTURISTIC BACKGROUND COMPONENT */}
        <AnimatedBackground />

        {/* Main Content */}
        <main className="relative z-10 w-full min-h-screen">
          {children}
        </main>

      </body>
    </html>
  );
}