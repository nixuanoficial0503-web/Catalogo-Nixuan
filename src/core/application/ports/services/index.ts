// ============================================================================
// NIXUAN — Service Port Interfaces
// ============================================================================

import type { UUID } from '../../domain/types/common.types';
import type { AuthUser, SignUpParams, SignInParams } from '../../domain/types/auth.types';

// ── Auth Service ──────────────────────────────────────────────────────────

export interface AuthResult {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export interface IAuthService {
  signUp(params: SignUpParams): Promise<AuthResult>;
  signIn(params: SignInParams): Promise<AuthResult>;
  signOut(): Promise<void>;
  resetPassword(email: string): Promise<void>;
  getUser(): Promise<AuthUser | null>;
  refreshSession(): Promise<AuthResult | null>;
}

// ── Storage Service ───────────────────────────────────────────────────────

export interface UploadParams {
  bucket: string;
  path: string;
  file: File | Buffer;
  contentType: string;
  upsert?: boolean;
}

export interface IStorageService {
  upload(params: UploadParams): Promise<string>; // Returns public URL
  delete(bucket: string, path: string): Promise<void>;
  getPublicUrl(bucket: string, path: string): string;
}
