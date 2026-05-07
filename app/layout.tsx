import './globals.css';
import { CartProvider } from './components/CartSystem';
import Footer from './components/Footer';
import BacksideBackground from './components/BacksideBackground';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-900 relative">
        <BacksideBackground />
        {/* --- THE FIX: Wrap the whole app in the cart memory --- */}
        <CartProvider>
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}