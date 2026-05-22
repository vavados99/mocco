'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/cn';

const links = [
  { href: '/b2b/dashboard',   label: 'Огляд' },
  { href: '/b2b/orders',      label: 'Заявки' },
  { href: '/b2b/saved-carts', label: 'Шаблони' },
];

export function B2BNav() {
  const pathname = usePathname();
  const router = useRouter();
  const onLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };
  return (
    <nav aria-label="B2B-кабінет" className="flex flex-wrap items-center gap-2">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={cn(
            'px-4 h-9 inline-flex items-center rounded-pill text-14 font-medium border transition-colors',
            pathname.startsWith(l.href)
              ? 'bg-accent text-white border-accent'
              : 'bg-surface border-line text-ink hover:border-accent'
          )}
        >
          {l.label}
        </Link>
      ))}
      <button
        type="button"
        onClick={onLogout}
        className="ml-auto px-4 h-9 rounded-pill text-14 font-medium border border-line text-muted hover:text-danger hover:border-danger"
      >
        Вийти
      </button>
    </nav>
  );
}
