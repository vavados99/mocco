import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MarginCalcSection } from '@/components/home/MarginCalcSection';

describe('MarginCalcSection', () => {
  it('computes monthly profit using checks × profit-per-dessert × workingDays', () => {
    render(<MarginCalcSection />);
    const profit = screen.getByTestId('profit-month');
    // defaults: checksPerDay=15, markup=35%, wholesale=80, workingDays=26
    // profit/dessert = 80 * 0.35 = 28
    // monthly = 15 * 28 * 26 = 10 920
    expect(profit.textContent).toMatch(/10\s?920/);
  });

  it('shows breakdown line "{N} чеків × {M} ₴ × {D} днів"', () => {
    render(<MarginCalcSection />);
    expect(screen.getByTestId('breakdown')).toHaveTextContent('15 чеків × 28 ₴ × 26 днів');
  });

  it('shows range estimation 30/35/45/60% with current value highlighted', () => {
    render(<MarginCalcSection />);
    expect(screen.getByTestId('range-30')).toBeInTheDocument();
    expect(screen.getByTestId('range-35')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('range-45')).toBeInTheDocument();
    expect(screen.getByTestId('range-60')).toBeInTheDocument();
  });

  it('working days toggle 26 ↔ 30 changes monthly profit', () => {
    render(<MarginCalcSection />);
    fireEvent.click(screen.getByRole('button', { name: '30 днів' }));
    // 15 * 28 * 30 = 12 600
    expect(screen.getByTestId('profit-month').textContent).toMatch(/12\s?600/);
  });
});
