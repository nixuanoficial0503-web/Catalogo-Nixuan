// ============================================================================
// NIXUAN — Supabase Order Repository
// ============================================================================

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../clients/database.types';
import type {
  IOrderRepository,
  CreateOrderParams,
} from '../../../application/ports/repositories';
import type { OrderEntity } from '../../../domain/entities/order.entity';
import type { OrderItemEntity } from '../../../domain/entities/order-item.entity';
import type { UUID, PaginatedResult, PaginationParams } from '../../../domain/types/common.types';
import type { OrderStatus } from '../../../domain/types/enums';
import { NotFoundError } from '../../../domain/errors';

type DbOrder = Database['public']['Tables']['orders']['Row'];
type DbOrderItem = Database['public']['Tables']['order_items']['Row'];

function mapOrder(row: DbOrder): OrderEntity {
  return {
    id: row.id,
    orderNumber: row.order_number,
    userId: row.user_id,
    status: row.status,
    subtotal: row.subtotal,
    shippingCost: row.shipping_cost,
    tax: row.tax,
    discount: row.discount,
    total: row.total,
    currency: row.currency,
    stripePaymentIntentId: row.stripe_payment_intent_id,
    stripeChargeId: row.stripe_charge_id,
    shippingFullName: row.shipping_full_name,
    shippingPhone: row.shipping_phone,
    shippingAddressLine1: row.shipping_address_line1,
    shippingAddressLine2: row.shipping_address_line2,
    shippingCity: row.shipping_city,
    shippingState: row.shipping_state,
    shippingPostalCode: row.shipping_postal_code,
    shippingCountry: row.shipping_country,
    trackingNumber: row.tracking_number,
    trackingUrl: row.tracking_url,
    shippedAt: row.shipped_at,
    deliveredAt: row.delivered_at,
    customerNotes: row.customer_notes,
    adminNotes: row.admin_notes,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    paidAt: row.paid_at,
    cancelledAt: row.cancelled_at,
  };
}

function mapOrderItem(row: DbOrderItem): OrderItemEntity {
  return {
    id: row.id,
    orderId: row.order_id,
    variantId: row.variant_id,
    productId: row.product_id,
    productName: row.product_name,
    variantName: row.variant_name,
    sku: row.sku,
    unitPrice: row.unit_price,
    quantity: row.quantity,
    lineTotal: row.line_total,
    thumbnail: row.thumbnail,
    metadata: row.metadata,
    createdAt: row.created_at,
  };
}

export class SupabaseOrderRepository implements IOrderRepository {
  constructor(private readonly client: SupabaseClient<Database>) {}

  async create(params: CreateOrderParams): Promise<OrderEntity> {
    // 1. Insertar orden
    const { data: order, error: orderError } = await this.client
      .from('orders')
      .insert({
        user_id: params.userId,
        subtotal: params.subtotal,
        shipping_cost: params.shippingCost,
        tax: params.tax,
        discount: params.discount,
        total: params.total,
        currency: params.currency,
        shipping_full_name: params.shippingAddress.fullName,
        shipping_phone: params.shippingAddress.phone,
        shipping_address_line1: params.shippingAddress.addressLine1,
        shipping_address_line2: params.shippingAddress.addressLine2 ?? null,
        shipping_city: params.shippingAddress.city,
        shipping_state: params.shippingAddress.state,
        shipping_postal_code: params.shippingAddress.postalCode,
        shipping_country: params.shippingAddress.country,
        customer_notes: params.customerNotes ?? null,
      })
      .select()
      .single();

    if (orderError || !order) {
      throw new Error(`Failed to create order: ${orderError?.message}`);
    }

    // 2. Insertar order items
    const itemsToInsert = params.items.map((item) => ({
      order_id: order.id,
      variant_id: item.variantId,
      product_id: item.productId,
      product_name: item.productName,
      variant_name: item.variantName,
      sku: item.sku,
      unit_price: item.unitPrice,
      quantity: item.quantity,
      line_total: item.lineTotal,
      thumbnail: item.thumbnail ?? null,
    }));

    const { error: itemsError } = await this.client
      .from('order_items')
      .insert(itemsToInsert);

    if (itemsError) {
      throw new Error(`Failed to create order items: ${itemsError.message}`);
    }

    return mapOrder(order);
  }

  async findById(id: UUID): Promise<OrderEntity | null> {
    const { data, error } = await this.client
      .from('orders')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) return null;
    return mapOrder(data);
  }

  async findByOrderNumber(orderNumber: string): Promise<OrderEntity | null> {
    const { data, error } = await this.client
      .from('orders')
      .select('*')
      .eq('order_number', orderNumber)
      .single();

    if (error || !data) return null;
    return mapOrder(data);
  }

  async findByStripePaymentIntentId(piId: string): Promise<OrderEntity | null> {
    const { data, error } = await this.client
      .from('orders')
      .select('*')
      .eq('stripe_payment_intent_id', piId)
      .single();

    if (error || !data) return null;
    return mapOrder(data);
  }

  async findByUserId(
    userId: UUID,
    pagination: PaginationParams = { page: 1, pageSize: 10 }
  ): Promise<PaginatedResult<OrderEntity>> {
    const { page, pageSize } = pagination;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, error, count } = await this.client
      .from('orders')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;

    const total = count ?? 0;
    const totalPages = Math.ceil(total / pageSize);

    return {
      data: (data ?? []).map(mapOrder),
      total,
      page,
      pageSize,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  async updateStatus(id: UUID, status: OrderStatus): Promise<OrderEntity> {
    const updateData: Database['public']['Tables']['orders']['Update'] = {
      status,
    };

    // Timestamps automáticos según estado
    if (status === 'paid') {
      updateData.paid_at = new Date().toISOString();
    } else if (status === 'cancelled') {
      updateData.cancelled_at = new Date().toISOString();
    }

    const { data, error } = await this.client
      .from('orders')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundError('Orden', id);
    }

    return mapOrder(data);
  }

  async updateStripeIds(
    id: UUID,
    paymentIntentId: string,
    chargeId?: string
  ): Promise<OrderEntity> {
    const updateData: Database['public']['Tables']['orders']['Update'] = {
      stripe_payment_intent_id: paymentIntentId,
    };
    if (chargeId) {
      updateData.stripe_charge_id = chargeId;
    }

    const { data, error } = await this.client
      .from('orders')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundError('Orden', id);
    }

    return mapOrder(data);
  }

  async setPaidAt(id: UUID): Promise<void> {
    await this.client
      .from('orders')
      .update({ paid_at: new Date().toISOString() })
      .eq('id', id);
  }

  async getItems(orderId: UUID): Promise<OrderItemEntity[]> {
    const { data, error } = await this.client
      .from('order_items')
      .select('*')
      .eq('order_id', orderId);

    if (error) throw error;
    return (data ?? []).map(mapOrderItem);
  }
}
