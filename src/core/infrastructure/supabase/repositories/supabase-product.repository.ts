// ============================================================================
// NIXUAN — Supabase Product Repository
// ============================================================================

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../clients/database.types';
import type {
  IProductRepository,
  ProductFilters,
} from '../../../application/ports/repositories';
import type { ProductEntity, ProductWithStock } from '../../../domain/entities/product.entity';
import type { ProductVariantEntity } from '../../../domain/entities/product-variant.entity';
import type { PaginatedResult, PaginationParams, UUID } from '../../../domain/types/common.types';
import { NotFoundError } from '../../../domain/errors';

type DbProduct = Database['public']['Tables']['products']['Row'];
type DbVariant = Database['public']['Tables']['product_variants']['Row'];
type DbProductWithStock = Database['public']['Views']['v_products_with_stock']['Row'];

// ── Mappers ───────────────────────────────────────────────────────────────

function mapProduct(row: DbProduct): ProductEntity {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    category: row.category,
    basePrice: row.base_price,
    comparePrice: row.compare_price,
    currency: row.currency,
    status: row.status,
    featured: row.featured,
    images: row.images,
    thumbnail: row.thumbnail,
    tags: row.tags,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    metadata: row.metadata,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapProductWithStock(row: DbProductWithStock): ProductWithStock {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    category: row.category as ProductEntity['category'],
    basePrice: row.base_price,
    comparePrice: row.compare_price,
    currency: row.currency,
    status: row.status as ProductEntity['status'],
    featured: row.featured,
    images: row.images,
    thumbnail: row.thumbnail,
    tags: row.tags,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    metadata: row.metadata,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    totalStock: row.total_stock,
    availableStock: row.available_stock,
    activeVariantsCount: row.active_variants_count,
    minPrice: row.min_price,
    maxPrice: row.max_price,
  };
}

function mapVariant(row: DbVariant): ProductVariantEntity {
  return {
    id: row.id,
    productId: row.product_id,
    sku: row.sku,
    name: row.name,
    size: row.size,
    color: row.color,
    colorHex: row.color_hex,
    priceOverride: row.price_override,
    stock: row.stock,
    reservedStock: row.reserved_stock,
    lowStockThreshold: row.low_stock_threshold,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ── Repository ────────────────────────────────────────────────────────────

export class SupabaseProductRepository implements IProductRepository {
  constructor(private readonly client: SupabaseClient<Database>) {}

  async findById(id: UUID): Promise<ProductEntity | null> {
    const { data, error } = await this.client
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) return null;
    return mapProduct(data);
  }

  async findBySlug(slug: string): Promise<ProductEntity | null> {
    const { data, error } = await this.client
      .from('products')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'active')
      .single();

    if (error || !data) return null;
    return mapProduct(data);
  }

  async findAll(
    filters: ProductFilters = {},
    pagination: PaginationParams = { page: 1, pageSize: 12 }
  ): Promise<PaginatedResult<ProductWithStock>> {
    const { page, pageSize } = pagination;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = this.client
      .from('v_products_with_stock')
      .select('*', { count: 'exact' })
      .eq('status', 'active');

    if (filters.category) {
      query = query.eq('category', filters.category);
    }
    if (filters.featured !== undefined) {
      query = query.eq('featured', filters.featured);
    }
    if (filters.search) {
      query = query.ilike('name', `%${filters.search}%`);
    }
    if (filters.tags && filters.tags.length > 0) {
      query = query.overlaps('tags', filters.tags);
    }
    if (filters.minPrice !== undefined) {
      query = query.gte('base_price', filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
      query = query.lte('base_price', filters.maxPrice);
    }

    query = query
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })
      .range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    const total = count ?? 0;
    const totalPages = Math.ceil(total / pageSize);

    return {
      data: (data ?? []).map(mapProductWithStock),
      total,
      page,
      pageSize,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  async findAllSlugs(): Promise<string[]> {
    const { data, error } = await this.client
      .from('products')
      .select('slug')
      .eq('status', 'active');

    if (error) throw error;
    return (data ?? []).map((p) => p.slug);
  }

  async getVariantsByProductId(productId: UUID): Promise<ProductVariantEntity[]> {
    const { data, error } = await this.client
      .from('product_variants')
      .select('*')
      .eq('product_id', productId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return (data ?? []).map(mapVariant);
  }

  async getVariantById(variantId: UUID): Promise<ProductVariantEntity | null> {
    const { data, error } = await this.client
      .from('product_variants')
      .select('*')
      .eq('id', variantId)
      .single();

    if (error || !data) return null;
    return mapVariant(data);
  }

  async getVariantsBySku(sku: string): Promise<ProductVariantEntity | null> {
    const { data, error } = await this.client
      .from('product_variants')
      .select('*')
      .eq('sku', sku)
      .single();

    if (error || !data) return null;
    return mapVariant(data);
  }

  async reserveStock(variantId: UUID, quantity: number): Promise<boolean> {
    const { data, error } = await this.client.rpc('fn_available_stock', {
      v_id: variantId,
    });

    if (error || (data as number) < quantity) return false;

    const { error: updateError } = await this.client
      .from('product_variants')
      .update({
        reserved_stock: (data as number) > 0
          ? quantity  // Simplified — in production use SQL increment
          : 0,
      })
      .eq('id', variantId);

    // Use raw SQL for atomic increment via RPC in production
    // For now, using a simpler approach
    const variant = await this.getVariantById(variantId);
    if (!variant) return false;

    const { error: err } = await this.client
      .from('product_variants')
      .update({
        reserved_stock: variant.reservedStock + quantity,
      })
      .eq('id', variantId)
      .gte('stock', variant.reservedStock + quantity); // Optimistic lock

    return !err;
  }

  async releaseStock(variantId: UUID, quantity: number): Promise<boolean> {
    const variant = await this.getVariantById(variantId);
    if (!variant) return false;

    const newReserved = Math.max(0, variant.reservedStock - quantity);

    const { error } = await this.client
      .from('product_variants')
      .update({ reserved_stock: newReserved })
      .eq('id', variantId);

    return !error;
  }

  async decrementStock(variantId: UUID, quantity: number): Promise<boolean> {
    const variant = await this.getVariantById(variantId);
    if (!variant) throw new NotFoundError('Variante', variantId);

    const newStock = variant.stock - quantity;
    const newReserved = Math.max(0, variant.reservedStock - quantity);

    if (newStock < 0) return false;

    const { error } = await this.client
      .from('product_variants')
      .update({
        stock: newStock,
        reserved_stock: newReserved,
      })
      .eq('id', variantId);

    return !error;
  }
}
