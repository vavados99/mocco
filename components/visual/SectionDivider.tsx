type Variant = 'wave' | 'diagonal' | 'step';
interface Props { variant?: Variant; fillFrom: string; fillTo: string; flip?: boolean; }

export function SectionDivider({ variant = 'diagonal', fillFrom, fillTo, flip }: Props) {
  const paths: Record<Variant, string> = {
    wave:     'M0,40 C300,80 700,0 1440,40 L1440,80 L0,80 Z',
    diagonal: 'M0,80 L1440,0 L1440,80 Z',
    step:     'M0,80 L720,80 L720,40 L1440,40 L1440,80 Z',
  };
  return (
    <div aria-hidden className="relative h-20 -mt-px" style={{ background: `var(${fillFrom})` }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      >
        <path d={paths[variant]} fill={`var(${fillTo})`} />
      </svg>
    </div>
  );
}
