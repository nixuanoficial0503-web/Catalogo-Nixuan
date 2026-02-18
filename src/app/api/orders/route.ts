// ============================================================================
// NIXUAN — API: /api/orders (GET) + /api/orders/[id] (GET)
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseOrderRepository } from '@/core/infrastructure/supabase/repositories/supabase-order.repository';
import { requireAuth } from '@/core/infrastructure/supabase/middleware/auth.middleware';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import { orderFilterSchema } from '@/core/application/validators';
import { formatCentsToCOP, getOrderStatusLabel } from '@/core/application/dtos';
import type { OrderDTO, OrderItemDTO } from '@/core/application/dtos';
import type { OrderEntity } from '@/core/domain/entities/order.entity';
import type { OrderItemEntity } from '@/core/domain/entities/order-item.entity';

function mapOrderItemToDTO(item: OrderItemEntity): OrderItemDTO {
  return {
    id: item.id,
    productName: item.productName,
    variantName: item.variantName,
    sku: item.sku,
    unitPrice: item.unitPrice,
    unitPriceFormatted: formatCentsToCOP(item.unitPrice),
    quantity: item.quantity,
    lineTotal: item.lineTotal,
    lineTotalFormatted: formatCentsToCOP(item.lineTotal),
    thumbnail: item.thumbnail,
  };
}

function mapOrderToDTO(
  order: OrderEntity,
  items: OrderItemEntity[] = []
): OrderDTO {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    statusLabel: getOrderStatusLabel(order.status),
    subtotal: order.subtotal,
    subtotalFormatted: formatCentsToCOP(order.subtotal),
    shippingCost: order.shippingCost,
    shippingCostFormatted: formatCentsToCOP(order.shippingCost),
    tax: order.tax,
    taxFormatted: formatCentsToCOP(order.tax),
    discount: order.discount,
    discountFormatted: formatCentsToCOP(order.discount),
    total: order.total,
    totalFormatted: formatCentsToCOP(order.total),
    currency: order.currency,
    shippingAddress: {
      fullName: order.shippingFullName,
      phone: order.shippingPhone,
      addressLine1: order.shippingAddressLine1,
      addressLine2: order.shippingAddressLine2,
      city: order.shippingCity,
      state: order.shippingState,
      postalCode: order.shippingPostalCode,
      country: order.shippingCountry,
    },
    trackingNumber: order.trackingNumber,
    trackingUrl: order.trackingUrl,
    customerNotes: order.customerNotes,
    items: items.map(mapOrderItemToDTO),
    createdAt: order.createdAt,
    paidAt: order.paidAt,
    shippedAt: order.shippedAt,
    deliveredAt: order.deliveredAt,
  };
}

// ── GET /api/orders ───────────────────────────────────────────────────────

export const GET = withErrorHandler(async (req: NextRequest) => {
  const user = await requireAuth();

  const { searchParams } = new URL(req.url);
  const params = Object.fromEntries(searchParams.entries());
  const filters = orderFilterSchema.parse(params);

  const supabase = await getSupabaseServerClient();
  const orderRepo = new SupabaseOrderRepository(supabase);

  const result = await orderRepo.findByUserId(user.id, {
    page: filters.page,
    pageSize: filters.pageSize,
  });

  return NextResponse.json({
    data: result.data.map((order) => mapOrderToDTO(order)),
    pagination: {
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      totalPages: result.totalPages,
      hasNext: result.hasNext,
      hasPrev: result.hasPrev,
    },
  });
});
