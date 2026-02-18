// ============================================================================
// NIXUAN — API: /api/cart (GET + POST)
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseCartRepository } from '@/core/infrastructure/supabase/repositories/supabase-cart.repository';
import { SupabaseProductRepository } from '@/core/infrastructure/supabase/repositories/supabase-product.repository';
import { requireAuth } from '@/core/infrastructure/supabase/middleware/auth.middleware';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import {
  checkRateLimit,
  getRateLimitKey,
  RATE_LIMIT_CONFIGS,
} from '@/core/infrastructure/shared/rate-limiter';
import { addToCartSchema } from '@/core/application/validators';
import { formatCentsToCOP } from '@/core/application/dtos';
import type { CartDTO, CartItemDTO } from '@/core/application/dtos';
import { getEffectivePrice, getAvailableStock } from '@/core/domain/entities/product-variant.entity';
import { InsufficientStockError, NotFoundError } from '@/core/domain/errors';

// ── GET /api/cart ─────────────────────────────────────────────────────────

export const GET = withErrorHandler(async (req: NextRequest) => {
  const user = await requireAuth();

  const supabase = await getSupabaseServerClient();
  const cartRepo = new SupabaseCartRepository(supabase);

  const items = await cartRepo.getByUserId(user.id);

  let subtotal = 0;
  const cartItems: CartItemDTO[] = items.map((item) => {
    const unitPrice = getEffectivePrice(item.variant, item.product.basePrice);
    const lineTotal = unitPrice * item.quantity;
    subtotal += lineTotal;

    return {
      id: item.id,
      variantId: item.variant.id,
      productId: item.product.id,
      productName: item.product.name,
      productSlug: item.product.slug,
      variantName: item.variant.name,
      size: item.variant.size,
      color: item.variant.color,
      colorHex: item.variant.colorHex,
      thumbnail: item.product.thumbnail,
      unitPrice,
      unitPriceFormatted: formatCentsToCOP(unitPrice),
      quantity: item.quantity,
      lineTotal,
      lineTotalFormatted: formatCentsToCOP(lineTotal),
      availableStock: getAvailableStock(item.variant),
    };
  });

  const cartDTO: CartDTO = {
    items: cartItems,
    itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    subtotalFormatted: formatCentsToCOP(subtotal),
  };

  return NextResponse.json({ data: cartDTO });
});

// ── POST /api/cart ────────────────────────────────────────────────────────

export const POST = withErrorHandler(async (req: NextRequest) => {
  const user = await requireAuth();
  const rateLimitKey = getRateLimitKey(req, 'cart', user.id);
  checkRateLimit(rateLimitKey, RATE_LIMIT_CONFIGS.authenticated);

  const body = await req.json();
  const input = addToCartSchema.parse(body);

  const supabase = await getSupabaseServerClient();
  const productRepo = new SupabaseProductRepository(supabase);
  const cartRepo = new SupabaseCartRepository(supabase);

  // Verificar que la variante existe y tiene stock
  const variant = await productRepo.getVariantById(input.variantId);
  if (!variant || !variant.isActive) {
    throw new NotFoundError('Variante de producto', input.variantId);
  }

  const available = getAvailableStock(variant);
  if (available < input.quantity) {
    throw new InsufficientStockError(
      input.variantId,
      input.quantity,
      available
    );
  }

  // Agregar al carrito
  const cartItem = await cartRepo.addItem(
    user.id,
    input.variantId,
    input.quantity
  );

  return NextResponse.json(
    { data: cartItem, message: 'Producto agregado al carrito' },
    { status: 201 }
  );
});
