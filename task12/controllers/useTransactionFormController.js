'use client';
import { validateTransaction } from '../models/finance';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useFinance } from '../components/FinanceProvider';
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function useTransactionFormController() {
  const router = useRouter(),
    params = useSearchParams(),
    id = params.get('id');
  const { transactions, categories, loading, error: connectionError, save } = useFinance();
  const [values, setValues] = useState({
      amount: '',
      type: 'expense',
      categoryId: '',
      date: today(),
      comment: '',
    }),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const existing = transactions.find((item) => String(item.id) === id);
  useEffect(() => {
    if (existing) setValues({ ...existing, categoryId: String(existing.categoryId) });
  }, [existing]);
  function change(e) {
    const { name, value } = e.target;
    setValues((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'type' ? { categoryId: '' } : {}),
    }));
  }
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const amount = Number(values.amount);
    const validationError = validateTransaction(values, categories);
    if (validationError) {
      setError(validationError);
      return;
    }
    setBusy(true);
    setError('');
    try {
      await save(
        { ...values, amount: Math.round(amount * 100) / 100, comment: values.comment.trim() },
        id,
      );
      router.push('/');
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return {
    id,
    loading,
    connectionError,
    existing,
    values,
    error,
    busy,
    change,
    submit,
    categories,
  };
}
