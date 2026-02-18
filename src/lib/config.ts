// ============================================================================
// NIXUAN — App Configuration
// ============================================================================

export const APP_CONFIG = {
  name: 'NIXUAN',
  description: 'Streetwear colombiano con actitud',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  currency: 'COP' as const,
  locale: 'es-CO',
  defaultCountry: 'CO',

  // Paginación
  defaultPageSize: 12,
  maxPageSize: 50,

  // Carrito
  maxCartItems: 20,
  maxQuantityPerItem: 10,

  // Órdenes
  orderPrefix: 'NXN',
  orderExpirationMinutes: 30,

  // Imágenes
  productImageBucket: 'product-images',
  avatarBucket: 'avatars',
  maxImageSize: 5 * 1024 * 1024, // 5MB

  // SEO
  defaultOgImage: '/og-image.png',

  // WhatsApp
  whatsappGreeting:
    '¡Hola! Soy el bot de NIXUAN. Escribe *ayuda* para ver los comandos disponibles.',
} as const;

// ── Supabase URLs helper ──────────────────────────────────────────────────

export function getStorageUrl(bucket: string, path: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${base}/storage/v1/object/public/${bucket}/${path}`;
}
