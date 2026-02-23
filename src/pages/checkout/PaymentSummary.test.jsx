import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { PaymentSummary } from './PaymentSummary';

describe('Payment Summary Component', () => {
  let loadCart;
  let paymentSummary;

  beforeEach(() => {
    paymentSummary = {
      "totalItems": 4,
      "productCostCents": 5365,
      "shippingCostCents": 499,
      "totalCostBeforeTaxCents": 5864,
      "taxCents": 586,
      "totalCostCents": 6450
    };

    loadCart = vi.fn();
  })
  it('displays the correct details', async () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    );

    expect(screen.getByText('Items (4):')).toBeInTheDocument();

    expect(
      within(screen.getByTestId('payment-summary-product-cost')).getByText('$53.65')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('payment-summary-shipping-cost')
    ).toHaveTextContent('$4.99')

    expect(
      screen.getByTestId('payment-summary-total-before-tax')
    ).toHaveTextContent('$58.64')

    expect(
      screen.getByTestId('payment-summary-tax')
    ).toHaveTextContent('$5.86');

    expect(
      screen.getByTestId('payment-summary-total')
    ).toHaveTextContent('$64.50');

  });
})