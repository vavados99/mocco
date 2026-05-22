import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SkuCardV2 } from '@/components/home/SkuCardV2';

const mockProduct = {
  id: 'test', slug: 'test',
  name: { ua: 'Тестовий десерт' },
  tagline: { ua: 'тестовий tagline' },
  variants: [{ id: 'v1', name: { ua: 'Порція' }, price_uah: 75, moq: 6, suggested_retail_uah: 145, weight_g: 170 }],
  images: [{ src: '/test.jpg', alt: { ua: 'test' }, primary: true }],
  shelf_life: { chilled_days: 5 },
};

describe('SkuCardV2', () => {
  it('renders shelf-life pill separately', () => {
    render(<SkuCardV2 product={mockProduct as any} onAddOpenDrawer={vi.fn()} />);
    expect(screen.getByTestId('shelf-pill')).toHaveTextContent('5 діб');
  });
  it('renders financial 2-line block with profit highlight', () => {
    render(<SkuCardV2 product={mockProduct as any} onAddOpenDrawer={vi.fn()} />);
    expect(screen.getByTestId('finance-line-1')).toHaveTextContent('Опт 75 ₴');
    expect(screen.getByTestId('finance-line-1')).toHaveTextContent('Рек. 145 ₴');
    expect(screen.getByTestId('finance-profit')).toHaveTextContent('Прибуток 70 ₴');
  });
  it('renders single CTA "Додати N шт" with MOQ injected', () => {
    render(<SkuCardV2 product={mockProduct as any} onAddOpenDrawer={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Додати 6 шт/ })).toBeInTheDocument();
  });
  it('does not render inline counter +/- on the card', () => {
    render(<SkuCardV2 product={mockProduct as any} onAddOpenDrawer={vi.fn()} />);
    expect(screen.queryByLabelText(/^Менше$/)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/^Більше$/)).not.toBeInTheDocument();
  });
});
