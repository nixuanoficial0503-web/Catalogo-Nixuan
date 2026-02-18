// ============================================================================
// NIXUAN — API: POST /api/checkout
// ============================================================================
// Flujo:
// 1. Validar input (Zod)
// 2. Obtener carrito del usuario
// 3. Verificar stock server-side
// 4. Calcular total server-side (NUNCA confiar en el frontend)
// 5. Reservar stock
// 6. Crear orden en DB (status: pending_payment)
// 7. Crear Payment Intent en Stripe
// 8. Guardar stripe_payment_intent_id en la orden
// 9. Retornar client_secret al frontend
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import Stripe from 'stripe';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseCartRepository } from '@/core/infrastructure/supabase/repositories/supabase-cart.repository';
import { SupabaseProductRepository } from '@/core/infrastructure/supabase/repositories/supabase-product.repository';
import { SupabaseOrderRepository } from '@/core/infrastructure/supabase/repositories/supabase-order.repository';
import { requireAuth } from '@/core/infrastructure/supabase/middleware/auth.middleware';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import {
  checkRateLimit,
  getRateLimitKey,
  RATE_LIMIT_CONFIGS,
} from '@/core/infrastructure/shared/rate-limiter';
import { logger } from '@/core/infrastructure/shared/logger';
import { checkoutSchema } from '@/core/application/validators';
import { formatCentsToCOP } from '@/core/application/dtos';
import type { CheckoutResultDTO } from '@/core/application/dtos';
import type { CreateOrderParams, CreateOrderItemParams } from '@/core/application/ports/repositories';
import {
  getEffectivePrice,
  getAvailableStock,
} from '@/core/domain/entities/product-variant.entity';
import {
  BusinessRuleError,
  InsufficientStockError,
  PaymentError,
} from '@/core/domain/errors';

// Inicializar Stripe
function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('Missing STRIPE_SECRET_KEY');
  return new Stripe(key, { apiVersion: '2024-12-18.acacia' });
}

export const POST = withErrorHandler(async (req: NextRequest) => {
  const user = await requireAuth();

  // Rate limit sensible para checkout
  const rateLimitKey = getRateLimitKey(req, 'checkout', user.id);
  checkRateLimit(rateLimitKey, RATE_LIMIT_CONFIGS.sensitive);

  // 1. Validar input
  const body = await req.json();
  const input = checkoutSchema.parse(body);

  const supabase = await getSupabaseServerClient();
  const cartRepo = new SupabaseCartRepository(supabase);
  const productRepo = new SupabaseProductRepository(supabase);
  const orderRepo = new SupabaseOrderRepository(supabase);

  // 2. Obtener carrito
  const cartItems = await cartRepo.getByUserId(user.id);
  if (cartItems.length === 0) {
    throw new BusinessRuleError('El carrito está vacío');
  }

  // 3 & 4. Verificar stock + calcular total SERVER-SIDE
  let subtotal = 0;
  const orderItems: CreateOrderItemParams[] = [];
  const stockReservations: Array<{ variantId: string; quantity: number }> = [];

  for (const item of cartItems) {
    const variant = await productRepo.getVariantById(item.variantId);
    if (!variant || !variant.isActive) {
      throw new BusinessRuleError(
        `El producto "${item.product.name}" ya no está disponible`
      );
    }

    const available = getAvailableStock(variant);
    if (available < item.quantity) {
      throw new InsufficientStockError(
        item.variantId,
        item.quantity,
        available
      );
    }

    const unitPrice = getEffectivePrice(variant, item.product.basePrice);
    const lineTotal = unitPrice * item.quantity;
    subtotal += lineTotal;

    orderItems.push({
      variantId: variant.id,
      productId: item.product.id,
      productName: item.product.name,
      variantName: variant.name,
      sku: variant.sku,
      unitPrice,
      quantity: item.quantity,
      lineTotal,
      thumbnail: item.product.thumbnail ?? undefined,
    });

    stockReservations.push({
      variantId: variant.id,
      quantity: item.quantity,
    });
  }

  // Calcular totales
  const shippingCost = 0; // TODO: Calcular envío
  const tax = 0; // TODO: Calcular IVA si aplica
  const discount = 0; // TODO: Aplicar cupones
  const total = subtotal + shippingCost + tax - discount;

  if (total <= 0) {
    throw new BusinessRuleError('El total de la orden debe ser mayor a 0');
  }

  // 5. Reservar stock
  for (const reservation of stockReservations) {
    const reserved = await productRepo.reserveStock(
      reservation.variantId,
      reservation.quantity
    );
    if (!reserved) {
      // Liberar reservas previas
      for (const prev of stockReservations) {
        if (prev.variantId === reservation.variantId) break;
        await productRepo.releaseStock(prev.variantId, prev.quantity);
      }
      throw new InsufficientStockError(
        reservation.variantId,
        reservation.quantity,
        0
      );
    }
  }

  try {
    // 6. Crear orden en DB
    const orderParams: CreateOrderParams = {
      userId: user.id,
      subtotal,
      shippingCost,
      tax,
      discount,
      total,
      currency: 'COP',
      shippingAddress: {
        fullName: input.shippingAddress.fullName,
        phone: input.shippingAddress.phone,
        addressLine1: input.shippingAddress.addressLine1,
        addressLine2: input.shippingAddress.addressLine2,
        city: input.shippingAddress.city,
        state: input.shippingAddress.state,
        postalCode: input.shippingAddress.postalCode,
        country: input.shippingAddress.country,
      },
      customerNotes: input.customerNotes,
      items: orderItems,
    };

    const order = await orderRepo.create(orderParams);

    logger.info('Order created', {
      orderId: order.id,
      orderNumber: order.orderNumber,
      total,
      userId: user.id,
    });

    // 7. Crear Payment Intent en Stripe
    const stripe = getStripe();
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total, // Ya está en centavos
      currency: 'cop',
      metadata: {
        order_id: order.id,
        order_number: order.orderNumber,
        user_id: user.id,
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    if (!paymentIntent.client_secret) {
      throw new PaymentError('No se pudo crear el intento de pago');
    }

    // 8. Guardar stripe IDs en la orden
    await orderRepo.updateStripeIds(order.id, paymentIntent.id);

    logger.info('Payment intent created', {
      orderId: order.id,
      paymentIntentId: paymentIntent.id,
    });

    // 9. Limpiar carrito
    await cartRepo.clearCart(user.id);

    // 10. Retornar result
    const result: CheckoutResultDTO = {
      orderId: order.id,
      orderNumber: order.orderNumber,
      clientSecret: paymentIntent.client_secret,
      total,
      totalFormatted: formatCentsToCOP(total),
    };

    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    // Si falla la creación de orden o Payment Intent, liberar stock
    logger.error('Checkout failed, releasing stock', {
      userId: user.id,
      error: error instanceof Error ? error.message : 'Unknown',
    });

    for (const reservation of stockReservations) {
      await productRepo.releaseStock(
        reservation.variantId,
        reservation.quantity
      );
    }

    throw error;
  }
});
