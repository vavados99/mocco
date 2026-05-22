'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';

export function LoginForm({ returnTo }: { returnTo: string }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [cafe, setCafe] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !name) return setError('Імʼя та email обовʼязкові.');
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, cafe }),
      });
      if (!res.ok) throw new Error('login failed');
      router.push(returnTo);
      router.refresh();
    } catch {
      setError('Не вдалось увійти. Спробуйте ще раз.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="text-12 uppercase tracking-widest text-muted block mb-1">E-mail <span className="text-danger">*</span></span>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className="block">
        <span className="text-12 uppercase tracking-widest text-muted block mb-1">Імʼя <span className="text-danger">*</span></span>
        <Input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label className="block">
        <span className="text-12 uppercase tracking-widest text-muted block mb-1">Назва закладу</span>
        <Input value={cafe} onChange={(e) => setCafe(e.target.value)} />
      </label>
      {error && <div className="rounded-input border border-danger/40 bg-danger/10 p-3 text-14">{error}</div>}
      <button type="submit" disabled={submitting} className="w-full h-11 px-6 rounded-input bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark disabled:opacity-50">
        {submitting ? 'Заходимо…' : 'Увійти'}
      </button>
      <p className="text-12 text-muted text-center">Вхід за посиланням на пошту — пароль не потрібен.</p>
    </form>
  );
}
