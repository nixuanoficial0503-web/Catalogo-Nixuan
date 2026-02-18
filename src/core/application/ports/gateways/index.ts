// ============================================================================
// NIXUAN — Gateway Port Interfaces
// ============================================================================

import type { UUID, CentsAmount } from '../../domain/types/common.types';

// ── Payment Gateway ───────────────────────────────────────────────────────

export interface CreatePaymentIntentParams {
  amount: CentsAmount;
  currency: string;
  orderId: UUID;
  customerEmail: string;
  metadata?: Record<string, string>;
}

export interface PaymentIntentResult {
  paymentIntentId: string;
  clientSecret: string;
  amount: CentsAmount;
  currency: string;
  status: string;
}

export interface WebhookEvent {
  id: string;
  type: string;
  data: Record<string, unknown>;
  created: number;
}

export interface IPaymentGateway {
  createPaymentIntent(params: CreatePaymentIntentParams): Promise<PaymentIntentResult>;
  constructWebhookEvent(payload: string, signature: string): WebhookEvent;
  retrievePaymentIntent(paymentIntentId: string): Promise<PaymentIntentResult>;
}

// ── WhatsApp Gateway ──────────────────────────────────────────────────────

export interface WhatsAppMessage {
  to: string;
  body: string;
}

export interface IncomingWhatsAppMessage {
  messageId: string;
  from: string;
  body: string;
  timestamp: number;
}

export interface IWhatsAppGateway {
  sendTextMessage(message: WhatsAppMessage): Promise<boolean>;
  verifyWebhookSignature(payload: string, signature: string): boolean;
  parseIncomingMessage(body: unknown): IncomingWhatsAppMessage | null;
}

// ── Email Gateway ─────────────────────────────────────────────────────────

export interface EmailMessage {
  to: string;
  subject: string;
  htmlBody: string;
  textBody?: string;
}

export interface IEmailGateway {
  send(message: EmailMessage): Promise<boolean>;
}
