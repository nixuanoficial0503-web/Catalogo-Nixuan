// ============================================================================
// NIXUAN — Value Objects
// ============================================================================

import type { CentsAmount, Currency } from '../types/common.types';

// ── Money VO ──────────────────────────────────────────────────────────────

export class Money {
  private constructor(
    public readonly amount: CentsAmount,
    public readonly currency: Currency
  ) {}

  static fromCents(amount: CentsAmount, currency: Currency = 'COP'): Money {
    if (!Number.isInteger(amount)) {
      throw new Error(`Money amount must be integer (cents), got: ${amount}`);
    }
    if (amount < 0) {
      throw new Error(`Money amount cannot be negative: ${amount}`);
    }
    return new Money(amount, currency);
  }

  /** Convierte centavos a formato display: 8500000 → "85,000" */
  toDisplay(): string {
    const whole = this.amount / 100;
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: this.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(whole);
  }

  /** Para enviar a Stripe (ya está en centavos) */
  toStripeCents(): number {
    return this.amount;
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.fromCents(this.amount + other.amount, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.fromCents(this.amount - other.amount, this.currency);
  }

  multiply(factor: number): Money {
    return Money.fromCents(Math.round(this.amount * factor), this.currency);
  }

  isZero(): boolean {
    return this.amount === 0;
  }

  isPositive(): boolean {
    return this.amount > 0;
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(
        `Cannot operate on different currencies: ${this.currency} vs ${other.currency}`
      );
    }
  }
}

// ── Email VO ──────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class Email {
  public readonly value: string;

  private constructor(email: string) {
    this.value = email.toLowerCase().trim();
  }

  static create(email: string): Email {
    const trimmed = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(trimmed)) {
      throw new Error(`Email inválido: ${email}`);
    }
    if (trimmed.length > 254) {
      throw new Error('Email demasiado largo (máximo 254 caracteres)');
    }
    return new Email(trimmed);
  }

  equals(other: Email): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}

// ── Phone VO ──────────────────────────────────────────────────────────────

const PHONE_REGEX = /^\+?[1-9]\d{6,14}$/;

export class Phone {
  public readonly value: string;

  private constructor(phone: string) {
    this.value = phone;
  }

  static create(phone: string): Phone {
    const cleaned = phone.replace(/[\s\-().]/g, '');
    if (!PHONE_REGEX.test(cleaned)) {
      throw new Error(`Teléfono inválido: ${phone}`);
    }
    return new Phone(cleaned);
  }

  /** Formato para WhatsApp API (sin +) */
  toWhatsApp(): string {
    return this.value.replace(/^\+/, '');
  }

  toString(): string {
    return this.value;
  }
}

// ── OrderStatus VO ────────────────────────────────────────────────────────

import { OrderStatus as OrderStatusEnum } from '../types/enums';

/** Transiciones válidas de estado de orden */
const VALID_TRANSITIONS: Record<string, string[]> = {
  [OrderStatusEnum.PENDING_PAYMENT]: [
    OrderStatusEnum.PAID,
    OrderStatusEnum.PAYMENT_FAILED,
    OrderStatusEnum.CANCELLED,
  ],
  [OrderStatusEnum.PAID]: [
    OrderStatusEnum.CONFIRMED,
    OrderStatusEnum.CANCELLED,
    OrderStatusEnum.REFUNDED,
  ],
  [OrderStatusEnum.CONFIRMED]: [
    OrderStatusEnum.PREPARING,
    OrderStatusEnum.CANCELLED,
    OrderStatusEnum.REFUNDED,
  ],
  [OrderStatusEnum.PREPARING]: [
    OrderStatusEnum.SHIPPED,
    OrderStatusEnum.CANCELLED,
  ],
  [OrderStatusEnum.SHIPPED]: [OrderStatusEnum.DELIVERED],
  [OrderStatusEnum.DELIVERED]: [],
  [OrderStatusEnum.CANCELLED]: [],
  [OrderStatusEnum.REFUNDED]: [],
  [OrderStatusEnum.PAYMENT_FAILED]: [
    OrderStatusEnum.PENDING_PAYMENT,
    OrderStatusEnum.CANCELLED,
  ],
};

export class OrderStatusVO {
  private constructor(public readonly value: string) {}

  static create(status: string): OrderStatusVO {
    const values = Object.values(OrderStatusEnum) as string[];
    if (!values.includes(status)) {
      throw new Error(`Estado de orden inválido: ${status}`);
    }
    return new OrderStatusVO(status);
  }

  canTransitionTo(next: string): boolean {
    const allowed = VALID_TRANSITIONS[this.value] ?? [];
    return allowed.includes(next);
  }

  assertCanTransitionTo(next: string): void {
    if (!this.canTransitionTo(next)) {
      throw new Error(
        `Transición de estado inválida: ${this.value} → ${next}`
      );
    }
  }
}

// ── ProductCategory VO ────────────────────────────────────────────────────

import {
  ProductCategory as ProductCategoryEnum,
  ProductCategoryLabel,
} from '../types/enums';

export class ProductCategoryVO {
  private constructor(
    public readonly value: string,
    public readonly label: string
  ) {}

  static create(category: string): ProductCategoryVO {
    const values = Object.values(ProductCategoryEnum) as string[];
    if (!values.includes(category)) {
      throw new Error(`Categoría de producto inválida: ${category}`);
    }
    return new ProductCategoryVO(
      category,
      ProductCategoryLabel[category as ProductCategoryEnum]
    );
  }

  static all(): ProductCategoryVO[] {
    return Object.values(ProductCategoryEnum).map((cat) =>
      ProductCategoryVO.create(cat)
    );
  }
}
