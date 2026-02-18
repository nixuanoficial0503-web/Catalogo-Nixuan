// ============================================================================
// NIXUAN — Data Transfer Objects (API Responses)
// ============================================================================

import type { CentsAmount, UUID } from '../../domain/types/common.types';
import type { ProductCategory, OrderStatus } from '../../domain/types/enums';
import { ProductCategoryLabel, OrderStatusLabel } from '../../domain/types/enums';

// ── Product DTO ───────────────────────────────────────────────────────────

export interface ProductDTO {
  id: UUID;
  name: string;
  slug: string;
  description: string;
  category: ProductCategory;
  categoryLabel: string;
  basePrice: CentsAmount;
  basePriceFormatted: string;
  comparePrice: CentsAmount | null;
  comparePriceFormatted: string | null;
  currency: string;
  featured: boolean;
  images: string[];
  thumbnail: string | null;
  tags: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  totalStock: number;
  availableStock: number;
  minPrice: CentsAmount;
  maxPrice: CentsAmount;
  minPriceFormatted: string;
  maxPriceFormatted: string;
  variants?: ProductVariantDTO[];
}

export interface ProductVariantDTO {
  id: UUID;
  sku: string;
  name: string;
  size: string;
  color: string;
  colorHex: string | null;
  price: CentsAmount;
  priceFormatted: string;
  availableStock: number;
  isLowStock: boolean;
  isActive: boolean;
}

// ── Cart DTO ──────────────────────────────────────────────────────────────

export interface CartDTO {
  items: CartItemDTO[];
  itemCount: number;
  subtotal: CentsAmount;
  subtotalFormatted: string;
}

export interface CartItemDTO {
  id: UUID;
  variantId: UUID;
  productId: UUID;
  productName: string;
  productSlug: string;
  variantName: string;
  size: string;
  color: string;
  colorHex: string | null;
  thumbnail: string | null;
  unitPrice: CentsAmount;
  unitPriceFormatted: string;
  quantity: number;
  lineTotal: CentsAmount;
  lineTotalFormatted: string;
  availableStock: number;
}

// ── Order DTO ─────────────────────────────────────────────────────────────

export interface OrderDTO {
  id: UUID;
  orderNumber: string;
  status: OrderStatus;
  statusLabel: string;
  subtotal: CentsAmount;
  subtotalFormatted: string;
  shippingCost: CentsAmount;
  shippingCostFormatted: string;
  tax: CentsAmount;
  taxFormatted: string;
  discount: CentsAmount;
  discountFormatted: string;
  total: CentsAmount;
  totalFormatted: string;
  currency: string;
  shippingAddress: ShippingAddressDTO;
  trackingNumber: string | null;
  trackingUrl: string | null;
  customerNotes: string | null;
  items: OrderItemDTO[];
  createdAt: string;
  paidAt: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
}

export interface OrderItemDTO {
  id: UUID;
  productName: string;
  variantName: string;
  sku: string;
  unitPrice: CentsAmount;
  unitPriceFormatted: string;
  quantity: number;
  lineTotal: CentsAmount;
  lineTotalFormatted: string;
  thumbnail: string | null;
}

export interface ShippingAddressDTO {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

// ── Checkout DTO ──────────────────────────────────────────────────────────

export interface CheckoutResultDTO {
  orderId: UUID;
  orderNumber: string;
  clientSecret: string;
  total: CentsAmount;
  totalFormatted: string;
}

// ── User DTO ──────────────────────────────────────────────────────────────

export interface UserDTO {
  id: UUID;
  email: string;
  fullName: string;
  phone: string | null;
  avatarUrl: string | null;
  address: ShippingAddressDTO | null;
  createdAt: string;
}

// ── Helpers de formateo ───────────────────────────────────────────────────

export function formatCentsToCOP(cents: CentsAmount): string {
  const whole = cents / 100;
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(whole);
}

export function getCategoryLabel(category: ProductCategory): string {
  return ProductCategoryLabel[category] ?? category;
}

export function getOrderStatusLabel(status: OrderStatus): string {
  return OrderStatusLabel[status] ?? status;
}
