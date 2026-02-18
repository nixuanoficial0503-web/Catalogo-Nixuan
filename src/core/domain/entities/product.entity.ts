// ============================================================================
// NIXUAN — Product Entity
// ============================================================================

import type { UUID, ISODateString, CentsAmount } from '../types/common.types';
import type { ProductCategory, ProductStatus } from '../types/enums';

export interface ProductEntity {
  id: UUID;
  name: string;
  slug: string;
  description: string;
  category: ProductCategory;
  basePrice: CentsAmount;
  comparePrice: CentsAmount | null;
  currency: string;
  status: ProductStatus;
  featured: boolean;
  images: string[];
  thumbnail: string | null;
  tags: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  metadata: Record<string, unknown>;
  sortOrder: number;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/** Producto con datos agregados de variantes */
export interface ProductWithStock extends ProductEntity {
  totalStock: number;
  availableStock: number;
  activeVariantsCount: number;
  minPrice: CentsAmount;
  maxPrice: CentsAmount;
}
