// ============================================================================
// NIXUAN — Domain Enums (espejan los ENUM de PostgreSQL)
// ============================================================================

export const UserRole = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const ProductCategory = {
  CAMISETA_NORMAL: 'camiseta_normal',
  OVERSIZE: 'oversize',
  BOXY_FIT: 'boxy_fit',
  BUSOS: 'busos',
  SUDADERAS: 'sudaderas',
  GORRAS: 'gorras',
} as const;
export type ProductCategory = (typeof ProductCategory)[keyof typeof ProductCategory];

export const ProductCategoryLabel: Record<ProductCategory, string> = {
  camiseta_normal: 'Camiseta Normal',
  oversize: 'Oversize',
  boxy_fit: 'Boxy Fit',
  busos: 'Busos',
  sudaderas: 'Sudaderas',
  gorras: 'Gorras',
};

export const ProductStatus = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  ARCHIVED: 'archived',
} as const;
export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus];

export const OrderStatus = {
  PENDING_PAYMENT: 'pending_payment',
  PAID: 'paid',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  PAYMENT_FAILED: 'payment_failed',
} as const;
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const OrderStatusLabel: Record<OrderStatus, string> = {
  pending_payment: 'Pendiente de pago',
  paid: 'Pagado',
  confirmed: 'Confirmado',
  preparing: 'En preparación',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
  refunded: 'Reembolsado',
  payment_failed: 'Pago fallido',
};

export const NotificationChannel = {
  EMAIL: 'email',
  WHATSAPP: 'whatsapp',
} as const;
export type NotificationChannel = (typeof NotificationChannel)[keyof typeof NotificationChannel];

export const NotificationStatus = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SENT: 'sent',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const;
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];

export const NotificationType = {
  ORDER_CONFIRMATION: 'order_confirmation',
  ORDER_STATUS_CHANGE: 'order_status_change',
  PASSWORD_RESET: 'password_reset',
  WELCOME: 'welcome',
  SHIPPING_UPDATE: 'shipping_update',
} as const;
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
