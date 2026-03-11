import { describe, it, expect, beforeEach, vi } from 'vitest';
import '../../src/components/features/sale-form.js';

describe('SaleForm Component', () => {
  let element;

  beforeEach(() => {
    element = document.createElement('sale-form');
    document.body.appendChild(element);
  });

  afterEach(() => {
    document.body.removeChild(element);
  });

  it('should be registered', () => {
    expect(customElements.get('sale-form')).toBeDefined();
  });

  it('should render form fields', () => {
    const shadowRoot = element.shadowRoot;
    expect(shadowRoot.querySelector('input[name="title"]')).toBeDefined();
    expect(shadowRoot.querySelector('textarea[name="description"]')).toBeDefined();
    expect(shadowRoot.querySelector('select[name="icon"]')).toBeDefined();
    expect(shadowRoot.querySelector('select[name="color"]')).toBeDefined();
  });
});
