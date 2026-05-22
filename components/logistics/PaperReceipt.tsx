'use client';
import { forwardRef } from 'react';
import { Typewriter } from '@/components/motion/Typewriter';
import { ZigzagTear } from '@/components/visual/ZigzagTear';
import { cn } from '@/lib/cn';

export interface ReceiptData {
  checks: number;
  markup: number;
  wholesale: number;
  retail: number;
  profit: number;
  workingDays: number;
  total: number;
  range: { markup: number; profit: number; active: boolean }[];
}

const fmt = (n: number) => Math.round(n).toLocaleString('uk-UA').replace(/,/g, ' ');

export const PaperReceipt = forwardRef<HTMLDivElement, { data: ReceiptData; className?: string }>(
  function PaperReceipt({ data, className }, ref) {
    return (
      <div className={cn('relative w-full', className)}>
        <div
          ref={ref}
          className="relative bg-[#F2EBDD] text-[#1A1411] font-mono shadow-[0_12px_32px_rgba(26,20,17,0.10)]"
          style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}
        >
          <ZigzagTear position="top" fill="#F9F8F6" />
          <ZigzagTear position="bottom" fill="#F9F8F6" />

          <div className="px-6 md:px-8">
            <pre
              className="text-12 md:text-14 leading-relaxed whitespace-pre-wrap text-[#1A1411]"
              style={{ fontFamily: 'inherit' }}
            >
{`==============================
   MOCCO DESSERTS · РОЗРАХУНОК
==============================`}
            </pre>

            <div className="mt-3 space-y-1 text-12 md:text-14">
              <ReceiptRow label="ЧЕКІВ / ДЕНЬ"      value={fmt(data.checks)} />
              <ReceiptRow label="НАЦІНКА"           value={`${data.markup}%`} />
              <ReceiptRow label="ЗАКУПКА"           value={`${fmt(data.wholesale)} ₴`} />
              <ReceiptRow label="РОЗДРІБ"           value={`${fmt(data.retail)} ₴`} />
              <ReceiptRow label="ПРИБУТОК/ПОРЦ."    value={`${fmt(data.profit)} ₴`} />
              <ReceiptRow label="РОБ. ДНІВ"         value={fmt(data.workingDays)} />
            </div>

            <div className="my-3 border-t border-dashed border-[rgba(26,20,17,0.3)]" />

            <div className="flex items-baseline justify-between text-14 md:text-16 font-bold">
              <span>РАЗОМ/МІСЯЦЬ:</span>
              <span className="t-num">
                <Typewriter value={fmt(data.total)} /> ₴
              </span>
            </div>

            <pre
              className="mt-4 text-12 md:text-14 leading-tight text-center"
              style={{ fontFamily: 'inherit' }}
            >
{`==============================`}
            </pre>
          </div>
        </div>
      </div>
    );
  },
);

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between t-num">
      <span>{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
