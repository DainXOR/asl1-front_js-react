import type { CustomerDTO } from '../dtos/customer.dto';
import type { DepositDTO } from '../dtos/deposit.dto';


const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const customersPath = `${API_URL}/api/customers`;

export const customers = {
  async getByAccountNumber(accountNumber: string): Promise<CustomerDTO | null> {
    const url = `${customersPath}/account/${encodeURIComponent(accountNumber)}`;
    console.log('[customers.getByAccountNumber] Request:', url);
    const res = await fetch(url);
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    console.log('[customers.getByAccountNumber] Response:', res.status, responseBody);
    if (!res.ok) throw new Error('Failed to fetch customer by account number');
    return responseBody;
  },

  async getAll(): Promise<CustomerDTO[]> {
    console.log('[customers.getAll] Request:', customersPath);
    const res = await fetch(customersPath);
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    console.log('[customers.getAll] Response:', res.status, responseBody);
    if (!res.ok) throw new Error('Failed to fetch customers');
    return responseBody;
  },

  async getByID(id: string): Promise<CustomerDTO> {
    const url = `${customersPath}/${id}`;
    console.log('[customers.getByID] Request:', url);
    const res = await fetch(url);
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    console.log('[customers.getByID] Response:', res.status, responseBody);
    if (!res.ok) throw new Error('Failed to fetch customer');
    return responseBody;
  },

  async post(customer: Omit<CustomerDTO, 'id' | 'accountNumber'>): Promise<CustomerDTO> {
    console.log('[customers.post] Request:', customersPath, customer);
    const res = await fetch(customersPath, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer),
    });
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    console.log('[customers.post] Response:', res.status, responseBody);
    if (!res.ok) throw new Error('Failed to create customer');
    return responseBody;
  },

  async deposit(deposit: Omit<DepositDTO, 'id' | 'amount'>): Promise<CustomerDTO> {
    console.log('[customers.post] Request:', customersPath +"/deposit", deposit);
    const res = await fetch(customersPath + "/deposit", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(deposit),
    });
    let responseBody;
    try {
      responseBody = await res.clone().json();
    } catch {
      responseBody = await res.text();
    }
    console.log('[customers.post] Response:', res.status, responseBody);
    if (!res.ok) throw new Error('Failed to deposit to the account of customer');
    return responseBody;
  },
};
