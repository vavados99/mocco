'use client';
import { Snowflake } from 'lucide-react';

interface Props {
  temp?: number;
}

export function ColdChainWidget({ temp = 4.2 }: Props) {
  return (
    <div className="inline-flex items-center gap-3 px-4 h-11 rounded-pill bg-white/10 backdrop-blur-md border border-white/20 text-white">
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        <span className="absolute inline-flex h-full w-full rounded-pill bg-emerald-400 opacity-75 animate-pulse-slow" />
        <span className="relative inline-flex rounded-pill h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <Snowflake className="h-4 w-4 text-white/80" aria-hidden />
      <span className="text-14 font-semibold t-num">{temp.toFixed(1)} °C</span>
      <span className="text-12 text-white/60 uppercase tracking-widest">холодний ланцюг</span>
    </div>
  );
}
