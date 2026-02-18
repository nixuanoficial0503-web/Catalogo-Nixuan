// ============================================================================
// NIXUAN — API: GET /api/products
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseProductRepository } from '@/core/infrastructure/supabase/repositories/supabase-product.repository';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import {
  checkRateLimit,
  getRateLimitKey,
  RATE_LIMIT_CONFIGS,
} from '@/core/infrastructure/shared/rate-limiter';
import { productFilterSchema } from '@/core/application/validators';
import { formatCentsToCOP, getCategoryLabel } from '@/core/application/dtos';
import type { ProductDTO, ProductVariantDTO } from '@/core/application/dtos';
import type { ProductWithStock } from '@/core/domain/entities/product.entity';

function mapToProductDTO(product: ProductWithStock): ProductDTO {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    category: product.category,
    categoryLabel: getCategoryLabel(product.category),
    basePrice: product.basePrice,
    basePriceFormatted: formatCentsToCOP(product.basePrice),
    comparePrice: product.comparePrice,
    comparePriceFormatted: product.comparePrice
      ? formatCentsToCOP(product.comparePrice)
      : null,
    currency: product.currency,
    featured: product.featured,
    images: product.images,
    thumbnail: product.thumbnail,
    tags: product.tags,
    seoTitle: product.seoTitle,
    seoDescription: product.seoDescription,
    totalStock: product.totalStock,
    availableStock: product.availableStock,
    minPrice: product.minPrice,
    maxPrice: product.maxPrice,
    minPriceFormatted: formatCentsToCOP(product.minPrice),
    maxPriceFormatted: formatCentsToCOP(product.maxPrice),
  };
}

export const GET = withErrorHandler(async (req: NextRequest) => {
  // Rate limit
  const rateLimitKey = getRateLimitKey(req, 'products');
  checkRateLimit(rateLimitKey, RATE_LIMIT_CONFIGS.public);

  // Parse query params
  const { searchParams } = new URL(req.url);
  const params = Object.fromEntries(searchParams.entries());
  const filters = productFilterSchema.parse(params);

  // Fetch products
  const supabase = await getSupabaseServerClient();
  const productRepo = new SupabaseProductRepository(supabase);

  const result = await productRepo.findAll(
    {
      category: filters.category,
      search: filters.search,
      featured: filters.featured,
      tags: filters.tags,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
    },
    { page: filters.page, pageSize: filters.pageSize }
  );

  return NextResponse.json({
    data: result.data.map(mapToProductDTO),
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
