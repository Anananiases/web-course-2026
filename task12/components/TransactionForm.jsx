'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TransactionForm() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    amount: '',
    category_id: '',
    date: new Date().toISOString().slice(0, 10),
    comment: '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/categories');
        if (!res.ok) throw new Error('Не удалось загрузить категории');
        setCategories(await res.json());
      } catch (e) {
        setError(e.message);
      }
    }
    load();
  }, []);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Сумма должна быть больше 0');
      return;
    }
    if (!form.category_id) {
      setError('Выберите категорию');
      return;
    }
    if (!form.date) {
      setError('Укажите дату');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Number(form.amount),
          category_id: Number(form.category_id),
          date: form.date,
          comment: form.comment || null,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Не удалось создать операцию');
      }
      router.push('/');
      router.refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Сумма
        <input type="number" step="0.01" min="0.01" value={form.amount}
          onChange={(e) => update('amount', e.target.value)} />
      </label>
      <label>
        Категория
        <select value={form.category_id}
          onChange={(e) => update('category_id', e.target.value)}>
          <option value="">— выберите —</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.type === 'income' ? 'доход' : 'расход'})
            </option>
          ))}
        </select>
      </label>
      <label>
        Дата
        <input type="date" value={form.date}
          onChange={(e) => update('date', e.target.value)} />
      </label>
      <label>
        Комментарий
        <textarea rows={3} value={form.comment}
          onChange={(e) => update('comment', e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={saving}>
        {saving ? 'Сохранение…' : 'Сохранить'}
      </button>
    </form>
  );
}