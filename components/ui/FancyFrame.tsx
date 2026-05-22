import type { ElementType, ReactNode, CSSProperties } from 'react';

// FancyFrame — vintage patisserie passe-partout.
// Double hairline border + 4 corner ✦ ornaments that "bite" through both lines.
// Variants: light (cream bg) | dark (brown bg).
// Used by Hero, Vitrina cards, and any boxed editorial block.

type Tone = 'light' | 'dark';

type Props = {
  children: ReactNode;
  as?: ElementType;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
  padded?: boolean; // applies var(--frame-pad) — default true
  innerGap?: number | string; // default 6px inset for inner hairline
  cornerSize?: number; // default 18
};

export function FancyFrame({
  children,
  as,
  tone = 'light',
  className = '',
  style,
  padded = true,
  innerGap = 'var(--frame-inner-gap)',
  cornerSize = 18,
}: Props) {
  const Tag = (as ?? 'section') as ElementType;

  const bg =
    tone === 'dark' ? 'var(--c-dark-800)' : 'var(--c-cream-light)';
  const cornerColor =
    tone === 'dark' ? 'var(--c-gold)' : 'var(--c-brown-700)';
  const lineOuter =
    tone === 'dark' ? 'var(--c-line-dark)' : 'rgba(58,40,24,0.30)';
  const lineInner =
    tone === 'dark' ? 'var(--c-line-dark-soft)' : 'rgba(58,40,24,0.12)';

  const half = -Math.round(cornerSize / 2);

  return (
    <Tag
      className={`fancy-frame ${className}`}
      style={{
        position: 'relative',
        background: bg,
        border: `1px solid ${lineOuter}`,
        padding: padded ? 'var(--frame-pad)' : 0,
        ...style,
      }}
    >
      {/* Inner hairline — pseudo-style via absolute span (works inside any tag) */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: innerGap,
          border: `1px solid ${lineInner}`,
          pointerEvents: 'none',
        }}
      />

      {/* 4 corner ✦ — "bite" through both lines via solid bg matching frame */}
      <Corner
        position="tl"
        color={cornerColor}
        bg={bg}
        size={cornerSize}
        offset={half}
      />
      <Corner
        position="tr"
        color={cornerColor}
        bg={bg}
        size={cornerSize}
        offset={half}
      />
      <Corner
        position="bl"
        color={cornerColor}
        bg={bg}
        size={cornerSize}
        offset={half}
      />
      <Corner
        position="br"
        color={cornerColor}
        bg={bg}
        size={cornerSize}
        offset={half}
      />

      {children}
    </Tag>
  );
}

function Corner({
  position,
  color,
  bg,
  size,
  offset,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  color: string;
  bg: string;
  size: number;
  offset: number;
}) {
  const pos: CSSProperties = { position: 'absolute', zIndex: 2 };
  if (position === 'tl') {
    pos.top = offset;
    pos.left = offset;
  } else if (position === 'tr') {
    pos.top = offset;
    pos.right = offset;
  } else if (position === 'bl') {
    pos.bottom = offset;
    pos.left = offset;
  } else {
    pos.bottom = offset;
    pos.right = offset;
  }

  return (
    <span
      aria-hidden
      style={{
        ...pos,
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: Math.max(10, Math.round(size * 0.78)),
        lineHeight: 1,
        color,
        background: bg,
        fontFamily: 'var(--font-mono), JetBrains Mono, monospace',
      }}
    >
      ✦
    </span>
  );
}
