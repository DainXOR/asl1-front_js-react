
import type { TransactionRequestDTO, TransactionDTO } from '../dtos/transaction.dto';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const transactionsPath = `${API_URL}/api/transactions`;


// Removed local TransactionDTO interface definition

export const transactions = {
  async post(transaction: TransactionRequestDTO): Promise<TransactionDTO> {
    const res = await fetch(transactionsPath, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(transaction),
    });
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    if (!res.ok) throw new Error('Failed to create transaction');
    return responseBody;
  },
  async getByAccountNumber(accountNumber: string): Promise<TransactionDTO[]> {
    const url = `${transactionsPath}/account/${encodeURIComponent(accountNumber)}`;
    const res = await fetch(url);
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    if (!res.ok) throw new Error('Failed to fetch transactions');
    return responseBody;
  },
};
