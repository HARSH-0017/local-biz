'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LockKeyhole, LogIn } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, loading, isAuthenticated } = useAdminAuth();
  const [usernameOrEmail, setUsernameOrEmail] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/admin');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    try {
      await login({
        username_or_email: usernameOrEmail,
        password,
      });
      router.replace('/admin');
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to sign in right now.');
    }
  };

  return (
    <div className="flex min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.15),_transparent_40%),linear-gradient(180deg,_#f8fafc,_#eef6f5)]">
      <div className="m-auto w-full max-w-md px-6">
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-8 shadow-float backdrop-blur">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-card">
              <LockKeyhole size={24} />
            </div>
            <h1 className="font-display text-3xl font-bold text-text">Admin Login</h1>
            <p className="mt-2 text-sm text-text-muted">
              Sign in with your backend admin credentials to manage live website data.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Username or Email</label>
              <input
                value={usernameOrEmail}
                onChange={(event) => setUsernameOrEmail(event.target.value)}
                className="input-field"
                placeholder="admin"
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                className="input-field"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-70">
              <LogIn size={16} /> {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-text-muted">
            Backend seed credentials default to `admin` / `admin123` unless you changed `.env`.
          </div>
          <div className="mt-4 text-center">
            <Link href="/" className="text-sm font-semibold text-primary hover:underline">
              Back to website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
