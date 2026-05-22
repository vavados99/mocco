'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error('[mocco] root error:', error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#1A0E08',
        color: '#E4D2B2',
        padding: '48px 32px',
        fontFamily: 'Manrope, system-ui, sans-serif',
        fontSize: 14,
        lineHeight: 1.55,
      }}
    >
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <h1
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 36,
            color: '#E0B26E',
            marginBottom: 24,
          }}
        >
          Помилка на сторінці
        </h1>

        <div
          style={{
            border: '1px solid #4B3420',
            background: '#26160E',
            borderRadius: 12,
            padding: 20,
            marginBottom: 16,
          }}
        >
          <p style={{ fontWeight: 600, marginBottom: 8, color: '#F4E6C8' }}>
            {error.name}: {error.message}
          </p>
          {error.digest && (
            <p style={{ color: '#947C5C', fontSize: 12 }}>
              digest: {error.digest}
            </p>
          )}
        </div>

        {error.stack && (
          <pre
            style={{
              background: '#0F0805',
              border: '1px solid #4B3420',
              padding: 16,
              borderRadius: 12,
              fontSize: 12,
              overflowX: 'auto',
              whiteSpace: 'pre-wrap',
              color: '#D4A574',
            }}
          >
            {error.stack}
          </pre>
        )}

        <button
          onClick={() => reset()}
          style={{
            marginTop: 24,
            padding: '12px 24px',
            borderRadius: 9999,
            background: '#E0B26E',
            color: '#0F0805',
            border: 'none',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Спробувати ще
        </button>
      </div>
    </div>
  );
}
