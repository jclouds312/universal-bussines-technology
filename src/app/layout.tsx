import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { ThemeProvider } from '@/components/common/ThemeProvider';

export const metadata: Metadata = {
  title: 'Universal Business Technology',
  description: 'Venta de software, diseño gráfico y sistemas personalizados.',
};

function WhatsAppButton() {
  return (
    <Button
      asChild
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        borderRadius: '50%',
        width: '60px',
        height: '60px',
        padding: '0',
        zIndex: 1000,
      }}
      className="bg-green-500 hover:bg-green-600 text-white"
    >
      <Link href="https://wa.me/573197368698" target="_blank">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M16.75 13.96c-.25-.12-1.47-.72-1.7-.84-.22-.12-.38-.2-.53.12-.15.31-.64.84-.79 1-.15.17-.29.18-.54.06-.25-.12-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72s-.03-.23.09-.34c.11-.1.25-.26.37-.39.12-.12.17-.21.25-.34.08-.13.04-.25-.02-.37-.06-.12-.53-1.29-.73-1.76-.19-.47-.39-.4-.53-.4h-.5c-.15 0-.38.07-.53.34-.15.27-.64.63-.64 1.54 0 .91.66 1.79.75 1.91.09.12 1.29 1.97 3.14 2.76.43.18.77.29 1.04.37.51.16.98.14 1.35.09.42-.06 1.25-.51 1.42-.98.18-.47.18-.87.12-.98-.05-.12-.2-.18-.44-.3zM12.02.02c-6.63 0-12 5.37-12 12s5.37 12 12 12 12-5.37 12-12-5.37-12-12-12zm0 21.98c-5.52 0-9.98-4.46-9.98-9.98s4.46-9.98 9.98-9.98 9.98 4.46 9.98 9.98-4.46 9.98-9.98 9.98zm0-16.98c-3.86 0-7 3.14-7 7a6.9 6.9 0 0 0 1.93 4.85l-1.18 3.44 3.54-1.16A6.97 6.97 0 0 0 12.02 19c3.86 0 7-3.14 7-7s-3.14-7-7-7z" />
        </svg>
        <span className="sr-only">Contact on WhatsApp</span>
      </Link>
    </Button>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased animated-gradient'
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <div className="relative flex min-h-dvh flex-col bg-background/80 backdrop-blur-sm">
              <Header />
              <main className="flex-1 pt-16 pb-24">{children}</main>
              <Footer />
            </div>
            <WhatsAppButton />
            <Toaster />
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
