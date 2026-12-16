import { Mulish, Sora } from 'next/font/google';
import '../styles/globals.scss';
import { ProviderGlobal } from '@/components/providers/provider-global';
import { Toaster } from 'sonner';

const font__primary = Mulish({
  variable: '--font-primary-next',
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  subsets: ['latin'],
});

const font__secondary = Sora({
  variable: '--font-secondary-next',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  display: 'swap',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${font__primary.variable} ${font__secondary.variable} antialiased`}
      >
        <ProviderGlobal>{children}</ProviderGlobal>
        <Toaster richColors theme="dark" />
      </body>
    </html>
  );
}
