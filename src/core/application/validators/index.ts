// ============================================================================
// NIXUAN — Zod Validators
// ============================================================================

import { z } from 'zod';

// ── Auth Schemas ──────────────────────────────────────────────────────────

export const signUpSchema = z.object({
  email: z
    .string()
    .email('Email inválido')
    .max(254, 'Email demasiado largo')
    .transform((v) => v.toLowerCase().trim()),
  password: z
    .string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(72, 'La contraseña no puede exceder 72 caracteres')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'La contraseña debe tener al menos una mayúscula, una minúscula y un número'
    ),
  fullName: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .trim(),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{6,14}$/, 'Teléfono inválido')
    .optional(),
});
export type SignUpInput = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
  email: z
    .string()
    .email('Email inválido')
    .transform((v) => v.toLowerCase().trim()),
  password: z.string().min(1, 'La contraseña es requerida'),
});
export type SignInInput = z.infer<typeof signInSchema>;

export const resetPasswordSchema = z.object({
  email: z
    .string()
    .email('Email inválido')
    .transform((v) => v.toLowerCase().trim()),
});
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

// ── Product Schemas ───────────────────────────────────────────────────────

const productCategories = [
  'camiseta_normal',
  'oversize',
  'boxy_fit',
  'busos',
  'sudaderas',
  'gorras',
] as const;

export const productFilterSchema = z.object({
  category: z.enum(productCategories).optional(),
  search: z.string().max(100).optional(),
  featured: z
    .string()
    .transform((v) => v === 'true')
    .optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  tags: z
    .string()
    .transform((v) => v.split(',').map((t) => t.trim()))
    .optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(12),
});
export type ProductFilterInput = z.infer<typeof productFilterSchema>;

// ── Cart Schemas ──────────────────────────────────────────────────────────

export const addToCartSchema = z.object({
  variantId: z.string().uuid('ID de variante inválido'),
  quantity: z
    .number()
    .int('La cantidad debe ser un número entero')
    .min(1, 'La cantidad mínima es 1')
    .max(10, 'La cantidad máxima es 10'),
});
export type AddToCartInput = z.infer<typeof addToCartSchema>;

export const updateCartItemSchema = z.object({
  quantity: z
    .number()
    .int('La cantidad debe ser un número entero')
    .min(1, 'La cantidad mínima es 1')
    .max(10, 'La cantidad máxima es 10'),
});
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;

// ── Checkout Schemas ──────────────────────────────────────────────────────

export const shippingAddressSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Nombre requerido')
    .max(100, 'Nombre demasiado largo')
    .trim(),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{6,14}$/, 'Teléfono inválido'),
  addressLine1: z
    .string()
    .min(5, 'Dirección requerida')
    .max(200, 'Dirección demasiado larga')
    .trim(),
  addressLine2: z
    .string()
    .max(200)
    .trim()
    .optional()
    .default(''),
  city: z
    .string()
    .min(2, 'Ciudad requerida')
    .max(100)
    .trim(),
  state: z
    .string()
    .min(2, 'Departamento/Estado requerido')
    .max(100)
    .trim(),
  postalCode: z
    .string()
    .min(3, 'Código postal requerido')
    .max(20)
    .trim(),
  country: z
    .string()
    .length(2, 'Código de país debe ser de 2 caracteres')
    .default('CO'),
});

export const checkoutSchema = z.object({
  shippingAddress: shippingAddressSchema,
  customerNotes: z
    .string()
    .max(500, 'Las notas no pueden exceder 500 caracteres')
    .trim()
    .optional()
    .default(''),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

// ── Order Schemas ─────────────────────────────────────────────────────────

export const orderFilterSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10),
});
export type OrderFilterInput = z.infer<typeof orderFilterSchema>;

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    'pending_payment',
    'paid',
    'confirmed',
    'preparing',
    'shipped',
    'delivered',
    'cancelled',
    'refunded',
    'payment_failed',
  ]),
  reason: z.string().max(500).optional(),
});
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;

// ── User Profile Schemas ──────────────────────────────────────────────────

export const updateProfileSchema = z.object({
  fullName: z
    .string()
    .min(2)
    .max(100)
    .trim()
    .optional(),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{6,14}$/, 'Teléfono inválido')
    .optional()
    .nullable(),
  addressLine1: z.string().max(200).trim().optional().nullable(),
  addressLine2: z.string().max(200).trim().optional().nullable(),
  city: z.string().max(100).trim().optional().nullable(),
  state: z.string().max(100).trim().optional().nullable(),
  postalCode: z.string().max(20).trim().optional().nullable(),
  country: z.string().length(2).optional(),
});
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

// ── Notification Schemas ──────────────────────────────────────────────────

export const notificationPayloadSchema = z.object({
  orderNumber: z.string().optional(),
  oldStatus: z.string().optional(),
  newStatus: z.string().optional(),
  orderTotal: z.number().optional(),
  currency: z.string().optional(),
});
export type NotificationPayload = z.infer<typeof notificationPayloadSchema>;
