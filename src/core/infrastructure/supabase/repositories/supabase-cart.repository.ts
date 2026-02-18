// ============================================================================
// NIXUAN — Supabase Cart Repository
// ============================================================================

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../clients/database.types';
import type {
  ICartRepository,
  CartItemWithDetails,
} from '../../../application/ports/repositories';
import type { CartItemEntity } from '../../../domain/entities/cart-item.entity';
import type { UUID } from '../../../domain/types/common.types';
import { NotFoundError, BusinessRuleError } from '../../../domain/errors';
import { MAX_CART_ITEMS } from '../../../domain/entities/cart-item.entity';

export class SupabaseCartRepository implements ICartRepository {
  constructor(private readonly client: SupabaseClient<Database>) {}

  async getByUserId(userId: UUID): Promise<CartItemWithDetails[]> {
    const { data, error } = await this.client
      .from('cart_items')
      .select(`
        *,
        variant:product_variants!variant_id (
          *,
          product:products!product_id (*)
        )
      `)
      .eq('user_id', userId)
      .order('added_at', { ascending: false });

    if (error) throw error;

    return (data ?? []).map((item) => {
      const variant = item.variant as unknown as Database['public']['Tables']['product_variants']['Row'] & {
        product: Database['public']['Tables']['products']['Row'];
      };

      return {
        id: item.id,
        userId: item.user_id,
        variantId: item.variant_id,
        quantity: item.quantity,
        addedAt: item.added_at,
        updatedAt: item.updated_at,
        product: {
          id: variant.product.id,
          name: variant.product.name,
          slug: variant.product.slug,
          description: variant.product.description,
          category: variant.product.category,
          basePrice: variant.product.base_price,
          comparePrice: variant.product.compare_price,
          currency: variant.product.currency,
          status: variant.product.status,
          featured: variant.product.featured,
          images: variant.product.images,
          thumbnail: variant.product.thumbnail,
          tags: variant.product.tags,
          seoTitle: variant.product.seo_title,
          seoDescription: variant.product.seo_description,
          metadata: variant.product.metadata,
          sortOrder: variant.product.sort_order,
          createdAt: variant.product.created_at,
          updatedAt: variant.product.updated_at,
        },
        variant: {
          id: variant.id,
          productId: variant.product_id,
          sku: variant.sku,
          name: variant.name,
          size: variant.size,
          color: variant.color,
          colorHex: variant.color_hex,
          priceOverride: variant.price_override,
          stock: variant.stock,
          reservedStock: variant.reserved_stock,
          lowStockThreshold: variant.low_stock_threshold,
          isActive: variant.is_active,
          sortOrder: variant.sort_order,
          metadata: variant.metadata,
          createdAt: variant.created_at,
          updatedAt: variant.updated_at,
        },
      };
    });
  }

  async addItem(
    userId: UUID,
    variantId: UUID,
    quantity: number
  ): Promise<CartItemEntity> {
    // Verificar límite de ítems en carrito
    const count = await this.getItemCount(userId);
    if (count >= MAX_CART_ITEMS) {
      throw new BusinessRuleError(
        `El carrito no puede tener más de ${MAX_CART_ITEMS} productos distintos`
      );
    }

    // Upsert: si ya existe la variante, actualizar cantidad
    const { data, error } = await this.client
      .from('cart_items')
      .upsert(
        {
          user_id: userId,
          variant_id: variantId,
          quantity,
        },
        {
          onConflict: 'user_id,variant_id',
        }
      )
      .select()
      .single();

    if (error) throw error;
    if (!data) throw new Error('Failed to add cart item');

    return {
      id: data.id,
      userId: data.user_id,
      variantId: data.variant_id,
      quantity: data.quantity,
      addedAt: data.added_at,
      updatedAt: data.updated_at,
    };
  }

  async updateQuantity(
    userId: UUID,
    itemId: UUID,
    quantity: number
  ): Promise<CartItemEntity> {
    const { data, error } = await this.client
      .from('cart_items')
      .update({ quantity })
      .eq('id', itemId)
      .eq('user_id', userId) // RLS extra safety
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundError('Cart item', itemId);
    }

    return {
      id: data.id,
      userId: data.user_id,
      variantId: data.variant_id,
      quantity: data.quantity,
      addedAt: data.added_at,
      updatedAt: data.updated_at,
    };
  }

  async removeItem(userId: UUID, itemId: UUID): Promise<void> {
    const { error } = await this.client
      .from('cart_items')
      .delete()
      .eq('id', itemId)
      .eq('user_id', userId);

    if (error) throw error;
  }

  async clearCart(userId: UUID): Promise<void> {
    const { error } = await this.client
      .from('cart_items')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;
  }

  async getItemCount(userId: UUID): Promise<number> {
    const { count, error } = await this.client
      .from('cart_items')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if (error) throw error;
    return count ?? 0;
  }
}
