export default function Summary({ transactions }) {
  const income = transactions
    .filter((t) => t.category_type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const expense = transactions
    .filter((t) => t.category_type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  return (
    <section className="summary">
      <div className="income">
        <div className="label">Доходы</div>
        <div className="value">+{income.toFixed(2)} ₽</div>
      </div>
      <div className="expense">
        <div className="label">Расходы</div>
        <div className="value">−{expense.toFixed(2)} ₽</div>
      </div>
      <div>
        <div className="label">Баланс</div>
        <div className="value">{(income - expense).toFixed(2)} ₽</div>
      </div>
    </section>
  );
}