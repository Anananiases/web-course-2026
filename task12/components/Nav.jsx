import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="nav">
      <Link href="/">Операции</Link>
      <Link href="/add">Добавить</Link>
    </nav>
  );
}