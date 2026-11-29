import Link from 'next/link';

export default function TransactionList({ transactions }) {
  if (!transactions.length) {
    return <p className="empty">Операций пока нет.</p>;
  }
  return (
    <div className="tx-list">
      {transactions.map((t) => (
        <Link key={t.id} href={`/transaction/${t.id}`} className="tx-item">
          <div>
            <div>{t.category_name}{t.comment ? ` — ${t.comment}` : ''}</div>
            <div className="meta">{t.date}</div>
          </div>
          <div className={`amount ${t.category_type}`}>
            {t.category_type === 'income' ? '+' : '−'}{t.amount.toFixed(2)} ₽
          </div>
        </Link>
      ))}
    </div>
  );
}