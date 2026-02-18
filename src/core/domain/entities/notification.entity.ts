// ============================================================================
// NIXUAN — Notification Entity
// ============================================================================

import type { UUID, ISODateString } from '../types/common.types';
import type {
  NotificationChannel,
  NotificationStatus,
  NotificationType,
} from '../types/enums';

export interface NotificationEntity {
  id: UUID;
  userId: UUID | null;
  orderId: UUID | null;
  type: NotificationType;
  channel: NotificationChannel;
  status: NotificationStatus;
  recipient: string;
  subject: string | null;
  body: string;
  payload: Record<string, unknown>;
  attempts: number;
  maxAttempts: number;
  lastError: string | null;
  nextAttemptAt: ISODateString | null;
  sentAt: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}
