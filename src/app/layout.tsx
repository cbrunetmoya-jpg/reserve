import type { Metadata } from 'next';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import '@/src/styles/globals.css';

export const metadata: Metadata = {
  title: 'ReServe - Rescata comida. Ahorra dinero. Salva el planeta.',
  description: 'Marketplace que conecta comercios gastronómicos con consumidores. Rescata comida de calidad a precio reducido en Santa Fe.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
