import TransactionForm from '@/components/TransactionForm';

export const metadata = { title: 'Добавить операцию' };

export default function AddPage() {
  return (
    <>
      <h1>Добавить операцию</h1>
      <TransactionForm />
    </>
  );
}