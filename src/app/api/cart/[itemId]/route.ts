// ============================================================================
// NIXUAN — API: /api/cart/[itemId] (PATCH + DELETE)
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseCartRepository } from '@/core/infrastructure/supabase/repositories/supabase-cart.repository';
import { requireAuth } from '@/core/infrastructure/supabase/middleware/auth.middleware';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import { updateCartItemSchema } from '@/core/application/validators';

type RouteContext = { params: Promise<{ itemId: string }> };

// ── PATCH /api/cart/[itemId] ──────────────────────────────────────────────

export const PATCH = withErrorHandler(
  async (req: NextRequest, context: RouteContext) => {
    const user = await requireAuth();
    const { itemId } = await context.params;

    const body = await req.json();
    const input = updateCartItemSchema.parse(body);

    const supabase = await getSupabaseServerClient();
    const cartRepo = new SupabaseCartRepository(supabase);

    const updated = await cartRepo.updateQuantity(
      user.id,
      itemId,
      input.quantity
    );

    return NextResponse.json({
      data: updated,
      message: 'Cantidad actualizada',
    });
  }
);

// ── DELETE /api/cart/[itemId] ─────────────────────────────────────────────

export const DELETE = withErrorHandler(
  async (_req: NextRequest, context: RouteContext) => {
    const user = await requireAuth();
    const { itemId } = await context.params;

    const supabase = await getSupabaseServerClient();
    const cartRepo = new SupabaseCartRepository(supabase);

    await cartRepo.removeItem(user.id, itemId);

    return NextResponse.json({
      message: 'Producto eliminado del carrito',
    });
  }
);
