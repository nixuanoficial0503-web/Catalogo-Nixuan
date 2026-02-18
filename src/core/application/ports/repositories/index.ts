// ============================================================================
// NIXUAN — Repository Port Interfaces
// ============================================================================

import type { ProductEntity, ProductWithStock } from '../../domain/entities/product.entity';
import type { ProductVariantEntity } from '../../domain/entities/product-variant.entity';
import type { OrderEntity, ShippingAddress } from '../../domain/entities/order.entity';
import type { OrderItemEntity } from '../../domain/entities/order-item.entity';
import type { CartItemEntity } from '../../domain/entities/cart-item.entity';
import type { UserEntity } from '../../domain/entities/user.entity';
import type { NotificationEntity } from '../../domain/entities/notification.entity';
import type { UUID, PaginatedResult, PaginationParams, CentsAmount } from '../../domain/types/common.types';
import type { ProductCategory, OrderStatus, NotificationChannel, NotificationType } from '../../domain/types/enums';

// ── Product Repository ────────────────────────────────────────────────────

export interface ProductFilters {
  category?: ProductCategory;
  status?: string;
  featured?: boolean;
  search?: string;
  tags?: string[];
  minPrice?: CentsAmount;
  maxPrice?: CentsAmount;
}

export interface IProductRepository {
  findById(id: UUID): Promise<ProductEntity | null>;
  findBySlug(slug: string): Promise<ProductEntity | null>;
  findAll(
    filters?: ProductFilters,
    pagination?: PaginationParams
  ): Promise<PaginatedResult<ProductWithStock>>;
  findAllSlugs(): Promise<string[]>;
  getVariantsByProductId(productId: UUID): Promise<ProductVariantEntity[]>;
  getVariantById(variantId: UUID): Promise<ProductVariantEntity | null>;
  getVariantsBySku(sku: string): Promise<ProductVariantEntity | null>;
  reserveStock(variantId: UUID, quantity: number): Promise<boolean>;
  releaseStock(variantId: UUID, quantity: number): Promise<boolean>;
  decrementStock(variantId: UUID, quantity: number): Promise<boolean>;
}

// ── Order Repository ──────────────────────────────────────────────────────

export interface CreateOrderParams {
  userId: UUID;
  subtotal: CentsAmount;
  shippingCost: CentsAmount;
  tax: CentsAmount;
  discount: CentsAmount;
  total: CentsAmount;
  currency: string;
  shippingAddress: ShippingAddress;
  customerNotes?: string;
  items: CreateOrderItemParams[];
}

export interface CreateOrderItemParams {
  variantId: UUID;
  productId: UUID;
  productName: string;
  variantName: string;
  sku: string;
  unitPrice: CentsAmount;
  quantity: number;
  lineTotal: CentsAmount;
  thumbnail?: string;
}

export interface IOrderRepository {
  create(params: CreateOrderParams): Promise<OrderEntity>;
  findById(id: UUID): Promise<OrderEntity | null>;
  findByOrderNumber(orderNumber: string): Promise<OrderEntity | null>;
  findByStripePaymentIntentId(piId: string): Promise<OrderEntity | null>;
  findByUserId(
    userId: UUID,
    pagination?: PaginationParams
  ): Promise<PaginatedResult<OrderEntity>>;
  updateStatus(id: UUID, status: OrderStatus): Promise<OrderEntity>;
  updateStripeIds(
    id: UUID,
    paymentIntentId: string,
    chargeId?: string
  ): Promise<OrderEntity>;
  setPaidAt(id: UUID): Promise<void>;
  getItems(orderId: UUID): Promise<OrderItemEntity[]>;
}

// ── Cart Repository ───────────────────────────────────────────────────────

export interface CartItemWithDetails extends CartItemEntity {
  product: ProductEntity;
  variant: ProductVariantEntity;
}

export interface ICartRepository {
  getByUserId(userId: UUID): Promise<CartItemWithDetails[]>;
  addItem(userId: UUID, variantId: UUID, quantity: number): Promise<CartItemEntity>;
  updateQuantity(userId: UUID, itemId: UUID, quantity: number): Promise<CartItemEntity>;
  removeItem(userId: UUID, itemId: UUID): Promise<void>;
  clearCart(userId: UUID): Promise<void>;
  getItemCount(userId: UUID): Promise<number>;
}

// ── User Repository ───────────────────────────────────────────────────────

export interface UpdateUserParams {
  fullName?: string;
  phone?: string;
  avatarUrl?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface IUserRepository {
  findById(id: UUID): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;
  update(id: UUID, params: UpdateUserParams): Promise<UserEntity>;
}

// ── Notification Repository ───────────────────────────────────────────────

export interface CreateNotificationParams {
  userId?: UUID;
  orderId?: UUID;
  type: NotificationType;
  channel: NotificationChannel;
  recipient: string;
  subject?: string;
  body: string;
  payload?: Record<string, unknown>;
}

export interface INotificationRepository {
  create(params: CreateNotificationParams): Promise<NotificationEntity>;
  findPending(limit?: number): Promise<NotificationEntity[]>;
  markProcessing(id: UUID): Promise<void>;
  markSent(id: UUID): Promise<void>;
  markFailed(id: UUID, error: string): Promise<void>;
  incrementAttempt(id: UUID, nextAttemptAt: Date): Promise<void>;
}
