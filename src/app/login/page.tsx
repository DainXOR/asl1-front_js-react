"use client";
import { useState } from "react";
import { customers } from '../../api/customers';
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loginForm, setLoginForm] = useState({ accountNumber: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ firstName: '', lastName: '', password: '', confirmPassword: '' });
  const [error, setError] = useState("");
  const router = useRouter();

  function handleLoginChange(e: React.ChangeEvent<HTMLInputElement>) {
  setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  }
  function handleRegisterChange(e: React.ChangeEvent<HTMLInputElement>) {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === 'login') {
      if (loginForm.accountNumber && loginForm.password) {
        setError("");
        try {
          // Use the API abstraction to get by account number
          const customer = await customers.getByAccountNumber(loginForm.accountNumber);
          if (customer) {
            localStorage.setItem('customerId', customer.id.toString());
            router.push("/dashboard");
          } else {
            setError("Account not found.");
          }
        } catch (err: any) {
          setError(err.message || 'Login error');
        }
      } else {
        setError("Please enter both account number and password.");
      }
    } else {
      if (!registerForm.firstName || !registerForm.lastName || !registerForm.password || !registerForm.confirmPassword) {
        setError("Please fill all fields.");
        return;
      }
      if (registerForm.password !== registerForm.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      setError("");
      try {
        const response = await customers.post({
          firstName: registerForm.firstName,
          lastName: registerForm.lastName,
          balance: 0,
        });
        if (response && response.id) {
          localStorage.setItem('customerId', response.id.toString());
        }
        router.push("/dashboard");
      } catch (err: any) {
        setError(err.message || 'Register error');
      }
    }
  }

  return (
    <main className="font-sans min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md bg-white dark:bg-black/80 rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">{mode === 'login' ? 'Login' : 'Register'}</h1>
         <form onSubmit={handleSubmit} className="space-y-4">
           {mode === 'login' ? (
             <>
               <input
                 name="accountNumber"
                 placeholder="Account Number"
                 value={loginForm.accountNumber}
                 onChange={handleLoginChange}
                 required
                 className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                 autoComplete="username"
               />
               <input
                 name="password"
                 type="password"
                 placeholder="Password"
                 value={loginForm.password}
                 onChange={handleLoginChange}
                 required
                 className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                 autoComplete="current-password"
               />
             </>
           ) : (
             <>
               <input
                 name="firstName"
                 placeholder="First Name"
                 value={registerForm.firstName}
                 onChange={handleRegisterChange}
                 required
                 className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
               <input
                 name="lastName"
                 placeholder="Last Name"
                 value={registerForm.lastName}
                 onChange={handleRegisterChange}
                 required
                 className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
               <input
                 name="password"
                 type="password"
                 placeholder="Password"
                 value={registerForm.password}
                 onChange={handleRegisterChange}
                 required
                 className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
               <input
                 name="confirmPassword"
                 type="password"
                 placeholder="Confirm Password"
                 value={registerForm.confirmPassword}
                 onChange={handleRegisterChange}
                 required
                 className="w-full px-4 py-2 rounded border border-black/10 dark:border-white/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
               />
             </>
           )}
           {error && <div className="text-red-600 text-sm">{error}</div>}
           <button type="submit" className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 transition-colors mt-2">
             {mode === 'login' ? 'Login' : 'Register'}
           </button>
         </form>
        <div className="mt-6 text-center">
          <button
            type="button"
            className="text-blue-600 hover:underline text-sm"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setError("");
               setLoginForm({ accountNumber: '', password: '' });
               setRegisterForm({ firstName: '', lastName: '', password: '', confirmPassword: '' });
            }}
          >
            {mode === 'login' ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </main>
  );
}
