import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Интернет-магазин | Web-технологии",
  description: "Учебный проект по дисциплине Web-технологии",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        {/* --- ШАПКА САЙТА --- */}
        <header style={{
          backgroundColor: '#ffffff',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          padding: '16px 0',
          position: 'sticky',
          top: 0,
          zIndex: 50
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            {/* Логотип */}
            <Link href="/" style={{ fontSize: '1.5rem', fontWeight: '800', color: '#4f46e5' }}>
              WebShop
            </Link>
            
            {/* Меню навигации */}
            <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <Link href="/" style={{ color: '#4b5563', fontWeight: '600' }}>Главная</Link>
              <Link href="/about" style={{ color: '#4b5563', fontWeight: '600' }}>О нас</Link>
              <Link href="/products" style={{ color: '#4b5563', fontWeight: '600' }}>Товары</Link>
              <Link href="/contacts" style={{ color: '#4b5563', fontWeight: '600' }}>Контакты</Link>
            </nav>
          </div>
        </header>

        {/* --- ОСНОВНОЙ КОНТЕНТ СТРАНИЦ --- */}
        {children}
        
        {/* --- ПОДВАЛ САЙТА (Footer) --- */}
        <footer style={{
          textAlign: 'center',
          padding: '40px 20px',
          marginTop: 'auto',
          color: '#6b7280',
          fontSize: '0.9rem'
        }}>
          © {new Date().getFullYear()} WebShop. Учебный проект.
        </footer>
      </body>
    </html>
  );
}