import { cn } from '@/lib/cn';

export function MeshBackground({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('absolute inset-0 overflow-hidden hidden lg:block', className)}>
      <div
        className="absolute inset-0 animate-mesh-drift motion-reduce:animate-none"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(232, 178, 122, 0.30) 0%, transparent 45%),
            radial-gradient(circle at 80% 20%, rgba(212, 82, 30, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 70% 80%, rgba(232, 178, 122, 0.20) 0%, transparent 50%),
            radial-gradient(circle at 30% 80%, rgba(236, 228, 216, 0.40) 0%, transparent 55%)
          `,
          filter: 'blur(24px)',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
