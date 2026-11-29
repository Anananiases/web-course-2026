'use client';

import { useEffect, useState } from 'react';
import Summary from '@/components/Summary';
import TransactionList from '@/components/TransactionList';

export default function HomePage() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ category_id: '', type: '', from: '', to: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadCategories() {
    try {
      const res = await fetch('/api/categories');
      if (!res.ok) throw new Error('Не удалось загрузить категории');
      setCategories(await res.json());
    } catch (e) {
      setError(e.message);
    }
  }

  async function loadTransactions(currentFilters) {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (currentFilters.category_id) params.set('category_id', currentFilters.category_id);
      if (currentFilters.type) params.set('type', currentFilters.type);
      if (currentFilters.from) params.set('from', currentFilters.from);
      if (currentFilters.to) params.set('to', currentFilters.to);
      const res = await fetch(`/api/transactions?${params.toString()}`);
      if (!res.ok) throw new Error('Не удалось загрузить операции');
      setTransactions(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
    loadTransactions(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h1>Операции</h1>
      <Summary transactions={transactions} />

      <div className="filters">
        <select
          value={filters.category_id}
          onChange={(e) => setFilters({ ...filters, category_id: e.target.value })}
        >
          <option value="">Все категории</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">Все типы</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
        <input type="date" value={filters.from}
          onChange={(e) => setFilters({ ...filters, from: e.target.value })} />
        <input type="date" value={filters.to}
          onChange={(e) => setFilters({ ...filters, to: e.target.value })} />
        <button onClick={() => loadTransactions(filters)}>Применить</button>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? <p>Загрузка…</p> : <TransactionList transactions={transactions} />}
    </>
  );
}