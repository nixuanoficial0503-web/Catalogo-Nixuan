// ============================================================================
// NIXUAN — Order Entity
// ============================================================================

import type { UUID, ISODateString, CentsAmount } from '../types/common.types';
import type { OrderStatus } from '../types/enums';

export interface OrderEntity {
  id: UUID;
  orderNumber: string;
  userId: UUID;
  status: OrderStatus;
  subtotal: CentsAmount;
  shippingCost: CentsAmount;
  tax: CentsAmount;
  discount: CentsAmount;
  total: CentsAmount;
  currency: string;

  // Stripe
  stripePaymentIntentId: string | null;
  stripeChargeId: string | null;

  // Shipping address snapshot
  shippingFullName: string;
  shippingPhone: string;
  shippingAddressLine1: string;
  shippingAddressLine2: string | null;
  shippingCity: string;
  shippingState: string;
  shippingPostalCode: string;
  shippingCountry: string;

  // Tracking
  trackingNumber: string | null;
  trackingUrl: string | null;
  shippedAt: ISODateString | null;
  deliveredAt: ISODateString | null;

  // Notes
  customerNotes: string | null;
  adminNotes: string | null;

  metadata: Record<string, unknown>;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  paidAt: ISODateString | null;
  cancelledAt: ISODateString | null;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}
