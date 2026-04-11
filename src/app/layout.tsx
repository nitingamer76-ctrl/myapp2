import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase/client-provider";

export const metadata: Metadata = {
  title: 'ForgeTrades | Elite Trading Journal',
  description: 'Master your trading psychology with ForgeTrades.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ForgeTrades',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: '#0d1117',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="apple-touch-icon" href="https://picsum.photos/seed/forge-icon/180/180" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen overflow-x-hidden selection:bg-primary/30">
        <FirebaseClientProvider>
          <main className="max-w-md mx-auto relative min-h-screen flex flex-col bg-background shadow-2xl">
            {children}
          </main>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
