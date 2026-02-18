module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/core/infrastructure/supabase/clients/server.client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSupabaseServerClient",
    ()=>getSupabaseServerClient
]);
// ============================================================================
// NIXUAN — Supabase Server Client (Server Components + API Routes)
// ============================================================================
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createServerClient.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
;
;
async function getSupabaseServerClient() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const supabaseUrl = ("TURBOPACK compile-time value", "https://ibguqbcczwhuelpsilml.supabase.co");
    const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImliZ3VxYmNjendodWVscHNpbG1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEyNzcyNDQsImV4cCI6MjA4Njg1MzI0NH0.mKmnBNSzFt5jYMyvWcbLUm_ZKRulW-dHxT85-CJts7s");
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])(supabaseUrl, supabaseAnonKey, {
        cookies: {
            getAll () {
                return cookieStore.getAll();
            },
            setAll (cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options })=>cookieStore.set(name, value, options));
                } catch  {
                // The `setAll` method was called from a Server Component.
                // This can be ignored if you have middleware refreshing sessions.
                }
            }
        }
    });
}
}),
"[project]/src/core/domain/errors/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================================
// NIXUAN — Domain Errors
// ============================================================================
// ── Base Domain Error ─────────────────────────────────────────────────────
__turbopack_context__.s([
    "AuthenticationError",
    ()=>AuthenticationError,
    "AuthorizationError",
    ()=>AuthorizationError,
    "BusinessRuleError",
    ()=>BusinessRuleError,
    "ConflictError",
    ()=>ConflictError,
    "DomainError",
    ()=>DomainError,
    "ExternalServiceError",
    ()=>ExternalServiceError,
    "InsufficientStockError",
    ()=>InsufficientStockError,
    "NotFoundError",
    ()=>NotFoundError,
    "PaymentError",
    ()=>PaymentError,
    "RateLimitError",
    ()=>RateLimitError,
    "ValidationError",
    ()=>ValidationError
]);
class DomainError extends Error {
    code;
    statusCode;
    isOperational;
    constructor(message, code, statusCode, isOperational = true){
        super(message);
        this.name = this.constructor.name;
        this.code = code;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, new.target.prototype);
    }
    toJSON() {
        return {
            error: {
                code: this.code,
                message: this.message,
                statusCode: this.statusCode
            }
        };
    }
}
class ValidationError extends DomainError {
    fields;
    constructor(message, fields = []){
        super(message, 'VALIDATION_ERROR', 400);
        this.fields = fields;
    }
    static fromFields(fields) {
        const message = fields.map((f)=>`${f.field}: ${f.message}`).join(', ');
        return new ValidationError(`Datos inválidos: ${message}`, fields);
    }
    toJSON() {
        return {
            error: {
                code: this.code,
                message: this.message,
                statusCode: this.statusCode,
                fields: this.fields
            }
        };
    }
}
class NotFoundError extends DomainError {
    constructor(resource, identifier){
        const msg = identifier ? `${resource} no encontrado: ${identifier}` : `${resource} no encontrado`;
        super(msg, 'NOT_FOUND', 404);
    }
}
class AuthenticationError extends DomainError {
    constructor(message = 'No autenticado'){
        super(message, 'AUTHENTICATION_ERROR', 401);
    }
}
class AuthorizationError extends DomainError {
    constructor(message = 'No tienes permisos para realizar esta acción'){
        super(message, 'AUTHORIZATION_ERROR', 403);
    }
}
class BusinessRuleError extends DomainError {
    constructor(message, code = 'BUSINESS_RULE_VIOLATION'){
        super(message, code, 422);
    }
}
class InsufficientStockError extends BusinessRuleError {
    variantId;
    requested;
    available;
    constructor(variantId, requested, available){
        super(`Stock insuficiente para variante ${variantId}: solicitado ${requested}, disponible ${available}`, 'INSUFFICIENT_STOCK');
        this.variantId = variantId;
        this.requested = requested;
        this.available = available;
        this.statusCode = 409;
    }
}
class PaymentError extends DomainError {
    constructor(message, code = 'PAYMENT_ERROR'){
        super(message, code, 402);
    }
}
class RateLimitError extends DomainError {
    retryAfter;
    constructor(retryAfter = 60){
        super('Demasiadas solicitudes. Intenta de nuevo más tarde.', 'RATE_LIMIT_EXCEEDED', 429);
        this.retryAfter = retryAfter;
    }
}
class ConflictError extends DomainError {
    constructor(message){
        super(message, 'CONFLICT', 409);
    }
}
class ExternalServiceError extends DomainError {
    service;
    constructor(service, message){
        super(`Error en servicio externo (${service}): ${message}`, 'EXTERNAL_SERVICE_ERROR', 502, true);
        this.service = service;
    }
}
}),
"[project]/src/core/infrastructure/supabase/repositories/supabase-product.repository.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================================
// NIXUAN — Supabase Product Repository
// ============================================================================
__turbopack_context__.s([
    "SupabaseProductRepository",
    ()=>SupabaseProductRepository
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/domain/errors/index.ts [app-route] (ecmascript)");
;
// ── Mappers ───────────────────────────────────────────────────────────────
function mapProduct(row) {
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
        updatedAt: row.updated_at
    };
}
function mapProductWithStock(row) {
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
        totalStock: row.total_stock,
        availableStock: row.available_stock,
        activeVariantsCount: row.active_variants_count,
        minPrice: row.min_price,
        maxPrice: row.max_price
    };
}
function mapVariant(row) {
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
        updatedAt: row.updated_at
    };
}
class SupabaseProductRepository {
    client;
    constructor(client){
        this.client = client;
    }
    async findById(id) {
        const { data, error } = await this.client.from('products').select('*').eq('id', id).single();
        if (error || !data) return null;
        return mapProduct(data);
    }
    async findBySlug(slug) {
        const { data, error } = await this.client.from('products').select('*').eq('slug', slug).eq('status', 'active').single();
        if (error || !data) return null;
        return mapProduct(data);
    }
    async findAll(filters = {}, pagination = {
        page: 1,
        pageSize: 12
    }) {
        const { page, pageSize } = pagination;
        const from = (page - 1) * pageSize;
        const to = from + pageSize - 1;
        let query = this.client.from('v_products_with_stock').select('*', {
            count: 'exact'
        }).eq('status', 'active');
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
        query = query.order('sort_order', {
            ascending: true
        }).order('created_at', {
            ascending: false
        }).range(from, to);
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
            hasPrev: page > 1
        };
    }
    async findAllSlugs() {
        const { data, error } = await this.client.from('products').select('slug').eq('status', 'active');
        if (error) throw error;
        return (data ?? []).map((p)=>p.slug);
    }
    async getVariantsByProductId(productId) {
        const { data, error } = await this.client.from('product_variants').select('*').eq('product_id', productId).eq('is_active', true).order('sort_order', {
            ascending: true
        });
        if (error) throw error;
        return (data ?? []).map(mapVariant);
    }
    async getVariantById(variantId) {
        const { data, error } = await this.client.from('product_variants').select('*').eq('id', variantId).single();
        if (error || !data) return null;
        return mapVariant(data);
    }
    async getVariantsBySku(sku) {
        const { data, error } = await this.client.from('product_variants').select('*').eq('sku', sku).single();
        if (error || !data) return null;
        return mapVariant(data);
    }
    async reserveStock(variantId, quantity) {
        const { data, error } = await this.client.rpc('fn_available_stock', {
            v_id: variantId
        });
        if (error || data < quantity) return false;
        const { error: updateError } = await this.client.from('product_variants').update({
            reserved_stock: data > 0 ? quantity // Simplified — in production use SQL increment
             : 0
        }).eq('id', variantId);
        // Use raw SQL for atomic increment via RPC in production
        // For now, using a simpler approach
        const variant = await this.getVariantById(variantId);
        if (!variant) return false;
        const { error: err } = await this.client.from('product_variants').update({
            reserved_stock: variant.reservedStock + quantity
        }).eq('id', variantId).gte('stock', variant.reservedStock + quantity); // Optimistic lock
        return !err;
    }
    async releaseStock(variantId, quantity) {
        const variant = await this.getVariantById(variantId);
        if (!variant) return false;
        const newReserved = Math.max(0, variant.reservedStock - quantity);
        const { error } = await this.client.from('product_variants').update({
            reserved_stock: newReserved
        }).eq('id', variantId);
        return !error;
    }
    async decrementStock(variantId, quantity) {
        const variant = await this.getVariantById(variantId);
        if (!variant) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NotFoundError"]('Variante', variantId);
        const newStock = variant.stock - quantity;
        const newReserved = Math.max(0, variant.reservedStock - quantity);
        if (newStock < 0) return false;
        const { error } = await this.client.from('product_variants').update({
            stock: newStock,
            reserved_stock: newReserved
        }).eq('id', variantId);
        return !error;
    }
}
}),
"[project]/src/core/infrastructure/shared/logger.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================================
// NIXUAN — Structured Logger
// ============================================================================
// Logger estructurado para producción.
// En Vercel, los logs se envían a stdout y se capturan automáticamente.
// Formato JSON para fácil parsing en herramientas de observabilidad.
// ============================================================================
__turbopack_context__.s([
    "logger",
    ()=>logger
]);
const LOG_LEVELS = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3
};
const MIN_LEVEL = process.env.LOG_LEVEL ?? (("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 'debug');
function shouldLog(level) {
    return LOG_LEVELS[level] >= LOG_LEVELS[MIN_LEVEL];
}
function formatEntry(level, message, data) {
    return {
        level,
        message,
        timestamp: new Date().toISOString(),
        service: 'nixuan',
        ...data && {
            data
        }
    };
}
function write(entry) {
    const output = JSON.stringify(entry);
    switch(entry.level){
        case 'error':
            console.error(output);
            break;
        case 'warn':
            console.warn(output);
            break;
        case 'debug':
            console.debug(output);
            break;
        default:
            console.log(output);
    }
}
const logger = {
    debug (message, data) {
        if (shouldLog('debug')) write(formatEntry('debug', message, data));
    },
    info (message, data) {
        if (shouldLog('info')) write(formatEntry('info', message, data));
    },
    warn (message, data) {
        if (shouldLog('warn')) write(formatEntry('warn', message, data));
    },
    error (message, data) {
        if (shouldLog('error')) write(formatEntry('error', message, data));
    },
    /**
   * Crea un logger con contexto (ej: requestId, userId)
   */ child (context) {
        return {
            debug: (msg, data)=>logger.debug(msg, {
                    ...context,
                    ...data
                }),
            info: (msg, data)=>logger.info(msg, {
                    ...context,
                    ...data
                }),
            warn: (msg, data)=>logger.warn(msg, {
                    ...context,
                    ...data
                }),
            error: (msg, data)=>logger.error(msg, {
                    ...context,
                    ...data
                })
        };
    }
};
}),
"[project]/src/core/infrastructure/shared/error-handler.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handleApiError",
    ()=>handleApiError,
    "withErrorHandler",
    ()=>withErrorHandler
]);
// ============================================================================
// NIXUAN — Centralized Error Handler
// ============================================================================
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$errors$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/errors.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/domain/errors/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/infrastructure/shared/logger.ts [app-route] (ecmascript)");
;
;
;
;
function handleApiError(error) {
    // ── Zod Validation Errors ──
    if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$errors$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ZodError"]) {
        const fields = error.errors.map((e)=>({
                field: e.path.join('.'),
                message: e.message
            }));
        const validationError = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ValidationError"].fromFields(fields);
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logger"].warn('Validation error', {
            fields,
            path: error.errors.map((e)=>e.path.join('.'))
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(validationError.toJSON(), {
            status: 400
        });
    }
    // ── Domain Errors (operational, expected) ──
    if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DomainError"]) {
        const level = error.statusCode >= 500 ? 'error' : 'warn';
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logger"][level](`${error.name}: ${error.message}`, {
            code: error.code,
            statusCode: error.statusCode
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(error.toJSON(), {
            status: error.statusCode
        });
    }
    // ── Unknown Errors (unexpected, log full stack) ──
    const message = error instanceof Error ? error.message : 'Error interno del servidor';
    const stack = error instanceof Error ? error.stack : undefined;
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logger"].error('Unhandled error', {
        message,
        stack,
        type: error?.constructor?.name ?? typeof error
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: {
            code: 'INTERNAL_ERROR',
            message: 'Error interno del servidor',
            statusCode: 500
        }
    }, {
        status: 500
    });
}
function withErrorHandler(handler) {
    return async (req, context)=>{
        try {
            return await handler(req, context);
        } catch (error) {
            return handleApiError(error);
        }
    };
}
}),
"[project]/src/core/infrastructure/shared/rate-limiter.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RATE_LIMIT_CONFIGS",
    ()=>RATE_LIMIT_CONFIGS,
    "checkRateLimit",
    ()=>checkRateLimit,
    "getClientIp",
    ()=>getClientIp,
    "getRateLimitHeaders",
    ()=>getRateLimitHeaders,
    "getRateLimitKey",
    ()=>getRateLimitKey
]);
// ============================================================================
// NIXUAN — Rate Limiter (In-Memory + Vercel KV compatible)
// ============================================================================
// Rate limiter basado en sliding window counter.
// En Vercel serverless, la memoria se comparte dentro de la misma instancia
// pero no entre instancias. Para producción con alto tráfico, migrar a
// Vercel KV (Redis) o Upstash.
//
// Para el volumen esperado de NIXUAN (streetwear), in-memory es suficiente
// como primera línea de defensa.
// ============================================================================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/domain/errors/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/infrastructure/shared/logger.ts [app-route] (ecmascript)");
;
;
const RATE_LIMIT_CONFIGS = {
    /** Endpoints públicos (catálogo, productos) */ public: {
        maxRequests: 60,
        windowMs: 60_000
    },
    /** Endpoints autenticados (carrito, perfil) */ authenticated: {
        maxRequests: 30,
        windowMs: 60_000
    },
    /** Endpoints sensibles (checkout, auth) */ sensitive: {
        maxRequests: 10,
        windowMs: 60_000
    },
    /** Webhooks (Stripe, WhatsApp) — más permisivos */ webhook: {
        maxRequests: 100,
        windowMs: 60_000
    }
};
// Almacenamiento en memoria
const store = new Map();
// Limpieza periódica para evitar memory leak
const CLEANUP_INTERVAL = 5 * 60_000; // 5 minutos
let lastCleanup = Date.now();
function cleanup() {
    const now = Date.now();
    if (now - lastCleanup < CLEANUP_INTERVAL) return;
    let cleaned = 0;
    for (const [key, entry] of store){
        if (entry.resetAt < now) {
            store.delete(key);
            cleaned++;
        }
    }
    if (cleaned > 0) {
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logger"].debug('Rate limiter cleanup', {
            cleaned,
            remaining: store.size
        });
    }
    lastCleanup = now;
}
function getClientIp(req) {
    const forwarded = req.headers.get('x-forwarded-for');
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    const realIp = req.headers.get('x-real-ip');
    if (realIp) return realIp;
    return 'unknown';
}
function getRateLimitKey(req, prefix, userId) {
    const identifier = userId ?? getClientIp(req);
    return `${prefix}:${identifier}`;
}
function checkRateLimit(key, config) {
    cleanup();
    const now = Date.now();
    const entry = store.get(key);
    // Primera request o ventana expirada
    if (!entry || entry.resetAt < now) {
        store.set(key, {
            count: 1,
            resetAt: now + config.windowMs
        });
        return;
    }
    // Incrementar contador
    entry.count++;
    if (entry.count > config.maxRequests) {
        const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$logger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logger"].warn('Rate limit exceeded', {
            key,
            count: entry.count,
            max: config.maxRequests,
            retryAfter
        });
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$errors$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RateLimitError"](retryAfter);
    }
}
function getRateLimitHeaders(key, config) {
    const entry = store.get(key);
    const remaining = entry ? Math.max(0, config.maxRequests - entry.count) : config.maxRequests;
    const resetAt = entry?.resetAt ?? Date.now() + config.windowMs;
    return {
        'X-RateLimit-Limit': config.maxRequests.toString(),
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': Math.ceil(resetAt / 1000).toString()
    };
}
}),
"[project]/src/core/application/validators/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCartSchema",
    ()=>addToCartSchema,
    "checkoutSchema",
    ()=>checkoutSchema,
    "notificationPayloadSchema",
    ()=>notificationPayloadSchema,
    "orderFilterSchema",
    ()=>orderFilterSchema,
    "productFilterSchema",
    ()=>productFilterSchema,
    "resetPasswordSchema",
    ()=>resetPasswordSchema,
    "shippingAddressSchema",
    ()=>shippingAddressSchema,
    "signInSchema",
    ()=>signInSchema,
    "signUpSchema",
    ()=>signUpSchema,
    "updateCartItemSchema",
    ()=>updateCartItemSchema,
    "updateOrderStatusSchema",
    ()=>updateOrderStatusSchema,
    "updateProfileSchema",
    ()=>updateProfileSchema
]);
// ============================================================================
// NIXUAN — Zod Validators
// ============================================================================
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
;
const signUpSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email('Email inválido').max(254, 'Email demasiado largo').transform((v)=>v.toLowerCase().trim()),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(8, 'La contraseña debe tener al menos 8 caracteres').max(72, 'La contraseña no puede exceder 72 caracteres').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'La contraseña debe tener al menos una mayúscula, una minúscula y un número'),
    fullName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2, 'El nombre debe tener al menos 2 caracteres').max(100, 'El nombre no puede exceder 100 caracteres').trim(),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().regex(/^\+?[1-9]\d{6,14}$/, 'Teléfono inválido').optional()
});
const signInSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email('Email inválido').transform((v)=>v.toLowerCase().trim()),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'La contraseña es requerida')
});
const resetPasswordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email('Email inválido').transform((v)=>v.toLowerCase().trim())
});
// ── Product Schemas ───────────────────────────────────────────────────────
const productCategories = [
    'camiseta_normal',
    'oversize',
    'boxy_fit',
    'busos',
    'sudaderas',
    'gorras'
];
const productFilterSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(productCategories).optional(),
    search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(100).optional(),
    featured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().transform((v)=>v === 'true').optional(),
    minPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(0).optional(),
    maxPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(0).optional(),
    tags: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().transform((v)=>v.split(',').map((t)=>t.trim())).optional(),
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).default(1),
    pageSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).max(50).default(12)
});
const addToCartSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    variantId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().uuid('ID de variante inválido'),
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int('La cantidad debe ser un número entero').min(1, 'La cantidad mínima es 1').max(10, 'La cantidad máxima es 10')
});
const updateCartItemSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int('La cantidad debe ser un número entero').min(1, 'La cantidad mínima es 1').max(10, 'La cantidad máxima es 10')
});
const shippingAddressSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    fullName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2, 'Nombre requerido').max(100, 'Nombre demasiado largo').trim(),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().regex(/^\+?[1-9]\d{6,14}$/, 'Teléfono inválido'),
    addressLine1: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(5, 'Dirección requerida').max(200, 'Dirección demasiado larga').trim(),
    addressLine2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(200).trim().optional().default(''),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2, 'Ciudad requerida').max(100).trim(),
    state: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2, 'Departamento/Estado requerido').max(100).trim(),
    postalCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(3, 'Código postal requerido').max(20).trim(),
    country: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().length(2, 'Código de país debe ser de 2 caracteres').default('CO')
});
const checkoutSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    shippingAddress: shippingAddressSchema,
    customerNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(500, 'Las notas no pueden exceder 500 caracteres').trim().optional().default('')
});
const orderFilterSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).default(1),
    pageSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).max(50).default(10)
});
const updateOrderStatusSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'pending_payment',
        'paid',
        'confirmed',
        'preparing',
        'shipped',
        'delivered',
        'cancelled',
        'refunded',
        'payment_failed'
    ]),
    reason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(500).optional()
});
const updateProfileSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    fullName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2).max(100).trim().optional(),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().regex(/^\+?[1-9]\d{6,14}$/, 'Teléfono inválido').optional().nullable(),
    addressLine1: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(200).trim().optional().nullable(),
    addressLine2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(200).trim().optional().nullable(),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(100).trim().optional().nullable(),
    state: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(100).trim().optional().nullable(),
    postalCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(20).trim().optional().nullable(),
    country: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().length(2).optional()
});
const notificationPayloadSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    orderNumber: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    oldStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    newStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    orderTotal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
}),
"[project]/src/core/domain/types/enums.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================================
// NIXUAN — Domain Enums (espejan los ENUM de PostgreSQL)
// ============================================================================
__turbopack_context__.s([
    "NotificationChannel",
    ()=>NotificationChannel,
    "NotificationStatus",
    ()=>NotificationStatus,
    "NotificationType",
    ()=>NotificationType,
    "OrderStatus",
    ()=>OrderStatus,
    "OrderStatusLabel",
    ()=>OrderStatusLabel,
    "ProductCategory",
    ()=>ProductCategory,
    "ProductCategoryLabel",
    ()=>ProductCategoryLabel,
    "ProductStatus",
    ()=>ProductStatus,
    "UserRole",
    ()=>UserRole
]);
const UserRole = {
    CUSTOMER: 'customer',
    ADMIN: 'admin'
};
const ProductCategory = {
    CAMISETA_NORMAL: 'camiseta_normal',
    OVERSIZE: 'oversize',
    BOXY_FIT: 'boxy_fit',
    BUSOS: 'busos',
    SUDADERAS: 'sudaderas',
    GORRAS: 'gorras'
};
const ProductCategoryLabel = {
    camiseta_normal: 'Camiseta Normal',
    oversize: 'Oversize',
    boxy_fit: 'Boxy Fit',
    busos: 'Busos',
    sudaderas: 'Sudaderas',
    gorras: 'Gorras'
};
const ProductStatus = {
    DRAFT: 'draft',
    ACTIVE: 'active',
    ARCHIVED: 'archived'
};
const OrderStatus = {
    PENDING_PAYMENT: 'pending_payment',
    PAID: 'paid',
    CONFIRMED: 'confirmed',
    PREPARING: 'preparing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled',
    REFUNDED: 'refunded',
    PAYMENT_FAILED: 'payment_failed'
};
const OrderStatusLabel = {
    pending_payment: 'Pendiente de pago',
    paid: 'Pagado',
    confirmed: 'Confirmado',
    preparing: 'En preparación',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
    refunded: 'Reembolsado',
    payment_failed: 'Pago fallido'
};
const NotificationChannel = {
    EMAIL: 'email',
    WHATSAPP: 'whatsapp'
};
const NotificationStatus = {
    PENDING: 'pending',
    PROCESSING: 'processing',
    SENT: 'sent',
    FAILED: 'failed',
    CANCELLED: 'cancelled'
};
const NotificationType = {
    ORDER_CONFIRMATION: 'order_confirmation',
    ORDER_STATUS_CHANGE: 'order_status_change',
    PASSWORD_RESET: 'password_reset',
    WELCOME: 'welcome',
    SHIPPING_UPDATE: 'shipping_update'
};
}),
"[project]/src/core/application/dtos/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ============================================================================
// NIXUAN — Data Transfer Objects (API Responses)
// ============================================================================
__turbopack_context__.s([
    "formatCentsToCOP",
    ()=>formatCentsToCOP,
    "getCategoryLabel",
    ()=>getCategoryLabel,
    "getOrderStatusLabel",
    ()=>getOrderStatusLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$types$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/domain/types/enums.ts [app-route] (ecmascript)");
;
function formatCentsToCOP(cents) {
    const whole = cents / 100;
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(whole);
}
function getCategoryLabel(category) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$types$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProductCategoryLabel"][category] ?? category;
}
function getOrderStatusLabel(status) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$domain$2f$types$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OrderStatusLabel"][status] ?? status;
}
}),
"[project]/src/app/api/products/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
// ============================================================================
// NIXUAN — API: GET /api/products
// ============================================================================
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$supabase$2f$clients$2f$server$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/infrastructure/supabase/clients/server.client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$supabase$2f$repositories$2f$supabase$2d$product$2e$repository$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/infrastructure/supabase/repositories/supabase-product.repository.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/infrastructure/shared/error-handler.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$rate$2d$limiter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/infrastructure/shared/rate-limiter.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$validators$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/application/validators/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$dtos$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/core/application/dtos/index.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
function mapToProductDTO(product) {
    return {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        category: product.category,
        categoryLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$dtos$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCategoryLabel"])(product.category),
        basePrice: product.basePrice,
        basePriceFormatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$dtos$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCentsToCOP"])(product.basePrice),
        comparePrice: product.comparePrice,
        comparePriceFormatted: product.comparePrice ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$dtos$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCentsToCOP"])(product.comparePrice) : null,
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
        minPriceFormatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$dtos$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCentsToCOP"])(product.minPrice),
        maxPriceFormatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$dtos$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCentsToCOP"])(product.maxPrice)
    };
}
const GET = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withErrorHandler"])(async (req)=>{
    // Rate limit
    const rateLimitKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$rate$2d$limiter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRateLimitKey"])(req, 'products');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$rate$2d$limiter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["checkRateLimit"])(rateLimitKey, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$shared$2f$rate$2d$limiter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RATE_LIMIT_CONFIGS"].public);
    // Parse query params
    const { searchParams } = new URL(req.url);
    const params = Object.fromEntries(searchParams.entries());
    const filters = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$application$2f$validators$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["productFilterSchema"].parse(params);
    // Fetch products
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$supabase$2f$clients$2f$server$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSupabaseServerClient"])();
    const productRepo = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$core$2f$infrastructure$2f$supabase$2f$repositories$2f$supabase$2d$product$2e$repository$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SupabaseProductRepository"](supabase);
    const result = await productRepo.findAll({
        category: filters.category,
        search: filters.search,
        featured: filters.featured,
        tags: filters.tags,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice
    }, {
        page: filters.page,
        pageSize: filters.pageSize
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        data: result.data.map(mapToProductDTO),
        pagination: {
            total: result.total,
            page: result.page,
            pageSize: result.pageSize,
            totalPages: result.totalPages,
            hasNext: result.hasNext,
            hasPrev: result.hasPrev
        }
    });
});
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__bd260a84._.js.map