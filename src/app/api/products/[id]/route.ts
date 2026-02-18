// ============================================================================
// NIXUAN — API: GET /api/products/[id]
// ============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getSupabaseServerClient } from '@/core/infrastructure/supabase/clients/server.client';
import { SupabaseProductRepository } from '@/core/infrastructure/supabase/repositories/supabase-product.repository';
import { withErrorHandler } from '@/core/infrastructure/shared/error-handler';
import { NotFoundError } from '@/core/domain/errors';
import { formatCentsToCOP, getCategoryLabel } from '@/core/application/dtos';
import type { ProductDTO, ProductVariantDTO } from '@/core/application/dtos';
import { getAvailableStock, getEffectivePrice, isLowStock } from '@/core/domain/entities/product-variant.entity';

export const GET = withErrorHandler(
  async (
    _req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    const { id } = await context.params;

    const supabase = await getSupabaseServerClient();
    const productRepo = new SupabaseProductRepository(supabase);

    // Intentar buscar por slug primero, luego por ID
    let product = await productRepo.findBySlug(id);
    if (!product) {
      product = await productRepo.findById(id);
    }

    if (!product) {
      throw new NotFoundError('Producto', id);
    }

    // Obtener variantes
    const variants = await productRepo.getVariantsByProductId(product.id);

    const variantDTOs: ProductVariantDTO[] = variants.map((v) => {
      const price = getEffectivePrice(v, product.basePrice);
      return {
        id: v.id,
        sku: v.sku,
        name: v.name,
        size: v.size,
        color: v.color,
        colorHex: v.colorHex,
        price,
        priceFormatted: formatCentsToCOP(price),
        availableStock: getAvailableStock(v),
        isLowStock: isLowStock(v),
        isActive: v.isActive,
      };
    });

    const dto: ProductDTO = {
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
      totalStock: variants.reduce((sum, v) => sum + v.stock, 0),
      availableStock: variants.reduce((sum, v) => sum + getAvailableStock(v), 0),
      minPrice: Math.min(...variantDTOs.map((v) => v.price), product.basePrice),
      maxPrice: Math.max(...variantDTOs.map((v) => v.price), product.basePrice),
      minPriceFormatted: formatCentsToCOP(
        Math.min(...variantDTOs.map((v) => v.price), product.basePrice)
      ),
      maxPriceFormatted: formatCentsToCOP(
        Math.max(...variantDTOs.map((v) => v.price), product.basePrice)
      ),
      variants: variantDTOs,
    };

    return NextResponse.json({ data: dto });
  }
);
