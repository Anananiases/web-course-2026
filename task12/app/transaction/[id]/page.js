'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function TransactionDetailPage() {
  const { id } = useParams();
  const [tx, setTx] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/transactions/${id}`);
        if (res.status === 404) throw new Error('Операция не найдена');
        if (!res.ok) throw new Error('Не удалось загрузить операцию');
        setTx(await res.json());
      } catch (e) {
        setError(e.message);
      }
    }
    load();
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!tx) return <p>Загрузка…</p>;

  const sign = tx.category_type === 'income' ? '+' : '−';

  return (
    <>
      <h1>Операция #{tx.id}</h1>
      <div className="tx-item" style={{ cursor: 'default' }}>
        <div>
          <div><strong>{tx.category_name}</strong> — {tx.comment || 'без комментария'}</div>
          <div className="meta">{tx.date}</div>
        </div>
        <div className={`amount ${tx.category_type}`}>
          {sign}{tx.amount.toFixed(2)} ₽
        </div>
      </div>
      <p style={{ marginTop: 24 }}>
        <Link href="/">← Назад к списку</Link>
      </p>
    </>
  );
}