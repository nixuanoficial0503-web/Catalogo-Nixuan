// ============================================================================
// NIXUAN — Supabase User Repository
// ============================================================================

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../clients/database.types';
import type {
  IUserRepository,
  UpdateUserParams,
} from '../../../application/ports/repositories';
import type { UserEntity } from '../../../domain/entities/user.entity';
import type { UUID } from '../../../domain/types/common.types';
import { NotFoundError } from '../../../domain/errors';

type DbUser = Database['public']['Tables']['users']['Row'];

function mapUser(row: DbUser): UserEntity {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    phone: row.phone,
    role: row.role,
    avatarUrl: row.avatar_url,
    addressLine1: row.address_line1,
    addressLine2: row.address_line2,
    city: row.city,
    state: row.state,
    postalCode: row.postal_code,
    country: row.country,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class SupabaseUserRepository implements IUserRepository {
  constructor(private readonly client: SupabaseClient<Database>) {}

  async findById(id: UUID): Promise<UserEntity | null> {
    const { data, error } = await this.client
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) return null;
    return mapUser(data);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const { data, error } = await this.client
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single();

    if (error || !data) return null;
    return mapUser(data);
  }

  async update(id: UUID, params: UpdateUserParams): Promise<UserEntity> {
    const updateData: Database['public']['Tables']['users']['Update'] = {};

    if (params.fullName !== undefined) updateData.full_name = params.fullName;
    if (params.phone !== undefined) updateData.phone = params.phone;
    if (params.avatarUrl !== undefined) updateData.avatar_url = params.avatarUrl;
    if (params.addressLine1 !== undefined) updateData.address_line1 = params.addressLine1;
    if (params.addressLine2 !== undefined) updateData.address_line2 = params.addressLine2;
    if (params.city !== undefined) updateData.city = params.city;
    if (params.state !== undefined) updateData.state = params.state;
    if (params.postalCode !== undefined) updateData.postal_code = params.postalCode;
    if (params.country !== undefined) updateData.country = params.country;

    const { data, error } = await this.client
      .from('users')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new NotFoundError('Usuario', id);
    }

    return mapUser(data);
  }
}
