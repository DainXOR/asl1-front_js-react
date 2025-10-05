"use client";
import { useEffect, useState } from "react";
import { transactions } from '../../api/transactions';
import { customers } from '../../api/customers';
import type { TransactionDTO } from '../../dtos/transaction.dto';
import type { CustomerDTO } from '../../dtos/customer.dto';
import Link from 'next/link';

interface formattedTransaction {
  text: string,
  color: string,
  type: string
};

export default function TransactionHistoryPage() {
  const [history, setHistory] = useState<TransactionDTO[]>([]);
  const [account, setAccount] = useState<CustomerDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      setLoading(true);
      setError("");
      try {
        const customerId = localStorage.getItem("customerId");
        if (!customerId) throw new Error("You must be logged in to view history.");
        const user = await customers.getByID(customerId);
        if (!user || !user.accountNumber) throw new Error("Could not determine your account number.");
        const txs = await transactions.getByAccountNumber(user.accountNumber);
        setHistory(txs);
        const data = await customers.getByID(customerId);
        setAccount(data);
      } catch (err: any) {
        setError(err.message || "Error fetching transaction history");
        setHistory([]);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const formatTransaction = (receiver:string, amount:number) => {

    let formated;
    let textColor;
    let type;

    if (receiver === account?.accountNumber){
      formated = "$"+amount.toLocaleString('en-US');
      textColor = "text-blue-700 dark:text-blue-300";
      type = "Incoming Transaction";
    } else {
      formated = "-$"+ amount.toLocaleString('en-US');
      textColor = "text-red-700 dark:text-red-300";
      type = "Outgoing Transaction";
    }

    const formattedText:formattedTransaction = {
      text: formated,
      color: textColor,
      type: type
    }
    return formattedText;
  };

  return (
    <main className="font-sans min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-3xl bg-white dark:bg-black/80 rounded-xl shadow-2xl p-10 border border-black/10 dark:border-white/10">
          { loading ? (
            <div className="text-center text-foreground/70 text-lg">Loading...</div>
          ) :account ? (
              <h1 className="text-3xl font-bold mb-8 text-center text-blue-700 dark:text-blue-300 tracking-tight">
                Transaction History for {account.firstName} {account.lastName}
              </h1>
            ): (
              <h1 className="text-3xl font-bold mb-8 text-center text-blue-700 dark:text-blue-300 tracking-tight">Customer not found!</h1>
            )
          }
        {loading ? (
          <div className="text-center text-foreground/70 text-lg">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-600 text-lg font-semibold">{error}</div>
        ) : history.length === 0 ? (
          <div className="text-center text-foreground/70 text-lg">No transactions found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="bg-blue-50 dark:bg-blue-900/30">
                  <th className="py-3 px-4 text-left rounded-l-lg">ID</th>
                  <th className="py-3 px-4 text-left rounded-l-lg">Transaction Type</th>
                  <th className="py-3 px-4 text-left">Sender Account</th>
                  <th className="py-3 px-4 text-left">Receiver Account</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-left rounded-r-lg">Date and Time</th>
                </tr>
              </thead>
              <tbody>
                {history.map(tx => {
                  const transactionFormated = formatTransaction(tx.receiverAccountNumber, tx.amount);
                  return(
                  <tr key={tx.id} className="bg-white dark:bg-black/60 shadow rounded-lg hover:bg-blue-100/60 dark:hover:bg-blue-900/40 transition-colors">
                    <td className="py-2 px-4 font-mono rounded-l-lg">{tx.id}</td>
                    <td className="py-2 px-4 font-mono rounded-l-lg">{transactionFormated.type}</td>
                    <td className="py-2 px-4 font-mono">{tx.senderAccountNumber}</td>
                    <td className="py-2 px-4 font-mono">{tx.receiverAccountNumber}</td>
                    <td className={`{py-2 px-4 font-mono text-right font-bold ${transactionFormated.color}}`}>
                      {transactionFormated.text}
                    </td>
                    <td className="py-2 px-4 font-mono rounded-r-lg">{new Date(tx.timestamp).toLocaleString('en-US')}</td>
                  </tr>
                );
                })
              }
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-8 text-center">
          <Link href="/dashboard" className="inline-block px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors text-sm">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
