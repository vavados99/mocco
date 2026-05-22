'use client';
interface Props { moq: number; onClick: () => void; }
export function SkuCardCTAButton({ moq, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Додати у кошик"
      className="w-full h-11 px-3 rounded-xl bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark transition-colors"
    >
      Додати у кошик
    </button>
  );
}
