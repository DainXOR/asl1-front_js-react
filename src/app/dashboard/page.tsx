"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { CustomerDTO } from '../../dtos/customer.dto';
import { customers } from '../../api/customers';

export default function DashboardPage() {
  const [account, setAccount] = useState<CustomerDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function fetchAccount() {
      setLoading(true);
      setError('');
      try {
        const id = typeof window !== 'undefined' ? localStorage.getItem('customerId') : null;
        if (!id) throw new Error('No user logged in');
        const data = await customers.getByID(id);
        setAccount(data);
      } catch (err: any) {
        setError(err.message || 'Error fetching account info');
        setAccount(null);
      } finally {
        setLoading(false);
      }
    }
    fetchAccount();
  }, []);

  return (
    <div className="flex min-h-screen font-sans bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-black/80 border-r border-black/10 dark:border-white/10 flex flex-col p-6 justify-between">
        <div>
          {loading ? (
            <div className="text-xs text-foreground/70">Loading account...</div>
          ) : error ? (
            <div className="text-xs text-red-600">{error}</div>
          ) : account ? (
            <>
              <div className="font-extrabold text-2xl mb-1 text-blue-700 dark:text-blue-300 tracking-tight">{account.firstName} {account.lastName}</div>
              <div className="text-sm text-foreground/80 mb-1">Account #:</div>
              <div className="text-lg font-mono font-semibold text-foreground mb-2">{account.accountNumber}</div>
              <div className="text-sm text-foreground/80 mb-1">Balance:</div>
              <div className="text-lg font-mono font-semibold text-green-700 dark:text-green-300">${account.balance.toFixed(2)}</div>
            </>
          ) : (
            <div className="text-xs text-foreground/70">No account found.</div>
          )}
          <nav className="flex flex-col gap-2 mt-8">
            <Link href="/transference" className="px-4 py-2 rounded transition-colors font-medium text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/30">Transfer Funds</Link>
            <Link href="/deposit" className="px-4 py-2 rounded transition-colors font-medium text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/30">Deposit Funds</Link>
            <Link href="/history" className="px-4 py-2 rounded transition-colors font-medium text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/30">Transaction History</Link>
            
          </nav>
        </div>
        <button
          onClick={() => {
            localStorage.clear();
            router.push('/login');
          }}
          className="mt-8 w-full rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 transition-colors text-sm"
        >
          Log out
        </button>
      </aside>
      {/* Main content */}
      <main className="flex-1 p-8 sm:p-12 bg-white/60 dark:bg-black/40 rounded-lg shadow-md mx-4 my-8">
        <h1 className="text-3xl font-bold mb-6 text-foreground">Dashboard</h1>
        <p className="mb-10 text-foreground/80">Welcome to your dashboard!</p>
        {/* Main dashboard content goes here. Add widgets, stats, etc. */}
      </main>
    </div>
  );
}
