// ============================================================================
// NIXUAN — API: GET /api/orders/[id]
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseOrderRepository } from '@/core/infrastructure/supabase/repositories/supabase-order.repository';
import { requireAuth } from '@/core/infrastructure/supabase/middleware/auth.middleware';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import { NotFoundError, AuthorizationError } from '@/core/domain/errors';
import { formatCentsToCOP, getOrderStatusLabel } from '@/core/application/dtos';
import type { OrderDTO, OrderItemDTO } from '@/core/application/dtos';

export const GET = withErrorHandler(
  async (
    _req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    const user = await requireAuth();
    const { id } = await context.params;

    const supabase = await getSupabaseServerClient();
    const orderRepo = new SupabaseOrderRepository(supabase);

    const order = await orderRepo.findById(id);
    if (!order) {
      throw new NotFoundError('Orden', id);
    }

    // Verificar que la orden pertenece al usuario
    if (order.userId !== user.id && user.role !== 'admin') {
      throw new AuthorizationError();
    }

    // Obtener items
    const items = await orderRepo.getItems(order.id);

    const itemDTOs: OrderItemDTO[] = items.map((item) => ({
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
    }));

    const dto: OrderDTO = {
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
      items: itemDTOs,
      createdAt: order.createdAt,
      paidAt: order.paidAt,
      shippedAt: order.shippedAt,
      deliveredAt: order.deliveredAt,
    };

    return NextResponse.json({ data: dto });
  }
);
