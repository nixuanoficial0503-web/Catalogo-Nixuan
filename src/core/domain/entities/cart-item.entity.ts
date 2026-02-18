// ============================================================================
// NIXUAN — Cart Item Entity
// ============================================================================

import type { UUID, ISODateString } from '../types/common.types';

export interface CartItemEntity {
  id: UUID;
  userId: UUID;
  variantId: UUID;
  quantity: number;
  addedAt: ISODateString;
  updatedAt: ISODateString;
}

/** Máximo de unidades por variante en carrito */
export const MAX_CART_ITEM_QUANTITY = 10;

/** Máximo de ítems distintos en carrito */
export const MAX_CART_ITEMS = 20;
