'use client';
import { useState } from 'react';
import { toast } from 'sonner';

export function DownloadReceiptButton({ targetRef }: { targetRef: React.RefObject<HTMLElement> }) {
  const [loading, setLoading] = useState(false);

  const onClick = async () => {
    if (!targetRef.current) return;
    setLoading(true);
    try {
      const mod = await import('html-to-image');
      const dataUrl = await mod.toPng(targetRef.current, {
        backgroundColor: '#F2EBDD',
        pixelRatio: 2,
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'mocco-rozrahunok.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast.success('Чек збережено');
    } catch (e) {
      console.error(e);
      toast.error('Не вдалось згенерувати PNG');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center justify-center h-11 px-5 rounded-input border border-line text-14 font-medium text-ink hover:border-accent disabled:opacity-60 transition-colors"
    >
      {loading ? 'Готується…' : 'Завантажити чек PNG'}
    </button>
  );
}
