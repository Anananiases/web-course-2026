import './globals.css';
import Nav from '@/components/Nav';

export const metadata = {
  title: 'Zen-Money (Next.js)',
  description: 'Учёт доходов и расходов — лабораторные №12–13',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}