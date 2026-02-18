// ============================================================================
// NIXUAN — Product Variant Entity
// ============================================================================

import type { UUID, ISODateString, CentsAmount } from '../types/common.types';

export interface ProductVariantEntity {
  id: UUID;
  productId: UUID;
  sku: string;
  name: string;
  size: string;
  color: string;
  colorHex: string | null;
  priceOverride: CentsAmount | null;
  stock: number;
  reservedStock: number;
  lowStockThreshold: number;
  isActive: boolean;
  sortOrder: number;
  metadata: Record<string, unknown>;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/** Stock disponible = stock - reservedStock */
export function getAvailableStock(variant: ProductVariantEntity): number {
  return variant.stock - variant.reservedStock;
}

/** Precio efectivo: override si existe, sino basePrice del producto */
export function getEffectivePrice(
  variant: ProductVariantEntity,
  productBasePrice: CentsAmount
): CentsAmount {
  return variant.priceOverride ?? productBasePrice;
}

/** Verifica si la variante tiene bajo stock */
export function isLowStock(variant: ProductVariantEntity): boolean {
  return getAvailableStock(variant) <= variant.lowStockThreshold;
}
