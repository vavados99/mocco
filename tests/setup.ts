import '@testing-library/jest-dom/vitest';

// Polyfill ResizeObserver for Radix UI components in jsdom
class ResizeObserverPolyfill {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const g = globalThis as any;
if (typeof g.ResizeObserver === 'undefined') {
  g.ResizeObserver = ResizeObserverPolyfill;
}

// Polyfill PointerCapture APIs for Radix in jsdom
const ep = (typeof Element !== 'undefined' ? Element.prototype : null) as any;
if (ep && !ep.hasPointerCapture) {
  ep.hasPointerCapture = () => false;
  ep.setPointerCapture = () => {};
  ep.releasePointerCapture = () => {};
}
