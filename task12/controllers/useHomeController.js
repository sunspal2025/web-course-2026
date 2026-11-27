'use client';
import { selectTransactions } from '../models/finance';
import { useState } from 'react';
import { useFinance } from '../components/FinanceProvider';

export function useHomeController() {
  const { transactions, categories, loading, error, remove } = useFinance();
  const [type, setType] = useState('all'),
    [actionError, setActionError] = useState(''),
    [busy, setBusy] = useState(null);
  async function deleteItem(id) {
    setBusy(id);
    setActionError('');
    try {
      await remove(id);
    } catch (e) {
      setActionError(e.message);
    } finally {
      setBusy(null);
    }
  }
  const items = selectTransactions(transactions, type);

  return { items, categories, loading, error, type, setType, actionError, busy, deleteItem };
}
