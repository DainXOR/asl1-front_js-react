"use client";
import { useState } from "react";
import Link from 'next/link';
import { transactions } from '../../api/transactions';
import { customers } from '../../api/customers';
import type { TransactionRequestDTO } from '../../dtos/transaction.dto';

export default function TransferPage() {
  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const customerId = localStorage.getItem("customerId");
      if (!customerId) {
        setMessage("You must be logged in to make a transfer.");
        setLoading(false);
        return;
      }
      // Fetch the user's account to get the account number
      const user = await customers.getByID(customerId);
      if (!user || !user.accountNumber) {
        setMessage("Could not determine your account number.");
        setLoading(false);
        return;
      }
      const transferRequest: TransactionRequestDTO = {
        senderAccountNumber: user.accountNumber,
        receiverAccountNumber: destination,
        amount: parseFloat(amount),
      };
      await transactions.post(transferRequest);
      setMessage("Transfer successful!");
      setDestination("");
      setAmount("");
    } catch (err: any) {
      setMessage("Transfer failed: " + (err.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="font-sans min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md bg-white dark:bg-black/80 rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Transfer Funds</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="destination"
            placeholder="Destination Account Number"
            value={destination}
            onChange={e => setDestination(e.target.value)}
            required
            className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
            className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {message && <div className="text-sm text-center text-red-600">{message}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 transition-colors mt-2"
          >
            {loading ? "Transferring..." : "Transfer"}
          </button>
        </form>
        <div className="mt-6 text-center">
          <Link href="/dashboard" className="text-blue-600 hover:underline text-sm">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}