// ============================================================================
// NIXUAN — Order Item Entity
// ============================================================================

import type { UUID, ISODateString, CentsAmount } from '../types/common.types';

export interface OrderItemEntity {
  id: UUID;
  orderId: UUID;
  variantId: UUID;
  productId: UUID;

  // Snapshot inmutable
  productName: string;
  variantName: string;
  sku: string;
  unitPrice: CentsAmount;
  quantity: number;
  lineTotal: CentsAmount;
  thumbnail: string | null;

  metadata: Record<string, unknown>;
  createdAt: ISODateString;
}
