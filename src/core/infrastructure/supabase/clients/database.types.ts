// ============================================================================
// NIXUAN — Supabase Database Types
// ============================================================================
// Generado manualmente para coincidir con el schema SQL de Fase 2.
// En producción, usar: npx supabase gen types typescript --linked
// ============================================================================

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          phone: string | null;
          role: 'customer' | 'admin';
          avatar_url: string | null;
          address_line1: string | null;
          address_line2: string | null;
          city: string | null;
          state: string | null;
          postal_code: string | null;
          country: string;
          metadata: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          phone?: string | null;
          role?: 'customer' | 'admin';
          avatar_url?: string | null;
          address_line1?: string | null;
          address_line2?: string | null;
          city?: string | null;
          state?: string | null;
          postal_code?: string | null;
          country?: string;
          metadata?: Record<string, unknown>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          full_name?: string;
          phone?: string | null;
          role?: 'customer' | 'admin';
          avatar_url?: string | null;
          address_line1?: string | null;
          address_line2?: string | null;
          city?: string | null;
          state?: string | null;
          postal_code?: string | null;
          country?: string;
          metadata?: Record<string, unknown>;
          updated_at?: string;
        };
      };

      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          category: 'camiseta_normal' | 'oversize' | 'boxy_fit' | 'busos' | 'sudaderas' | 'gorras';
          base_price: number;
          compare_price: number | null;
          currency: string;
          status: 'draft' | 'active' | 'archived';
          featured: boolean;
          images: string[];
          thumbnail: string | null;
          tags: string[];
          seo_title: string | null;
          seo_description: string | null;
          metadata: Record<string, unknown>;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          category: 'camiseta_normal' | 'oversize' | 'boxy_fit' | 'busos' | 'sudaderas' | 'gorras';
          base_price: number;
          compare_price?: number | null;
          currency?: string;
          status?: 'draft' | 'active' | 'archived';
          featured?: boolean;
          images?: string[];
          thumbnail?: string | null;
          tags?: string[];
          seo_title?: string | null;
          seo_description?: string | null;
          metadata?: Record<string, unknown>;
          sort_order?: number;
        };
        Update: {
          name?: string;
          slug?: string;
          description?: string;
          category?: 'camiseta_normal' | 'oversize' | 'boxy_fit' | 'busos' | 'sudaderas' | 'gorras';
          base_price?: number;
          compare_price?: number | null;
          status?: 'draft' | 'active' | 'archived';
          featured?: boolean;
          images?: string[];
          thumbnail?: string | null;
          tags?: string[];
          seo_title?: string | null;
          seo_description?: string | null;
          metadata?: Record<string, unknown>;
          sort_order?: number;
        };
      };

      product_variants: {
        Row: {
          id: string;
          product_id: string;
          sku: string;
          name: string;
          size: string;
          color: string;
          color_hex: string | null;
          price_override: number | null;
          stock: number;
          reserved_stock: number;
          low_stock_threshold: number;
          is_active: boolean;
          sort_order: number;
          metadata: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          sku: string;
          name: string;
          size: string;
          color: string;
          color_hex?: string | null;
          price_override?: number | null;
          stock?: number;
          reserved_stock?: number;
          low_stock_threshold?: number;
          is_active?: boolean;
          sort_order?: number;
          metadata?: Record<string, unknown>;
        };
        Update: {
          sku?: string;
          name?: string;
          size?: string;
          color?: string;
          color_hex?: string | null;
          price_override?: number | null;
          stock?: number;
          reserved_stock?: number;
          low_stock_threshold?: number;
          is_active?: boolean;
          sort_order?: number;
          metadata?: Record<string, unknown>;
        };
      };

      cart_items: {
        Row: {
          id: string;
          user_id: string;
          variant_id: string;
          quantity: number;
          added_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          variant_id: string;
          quantity?: number;
        };
        Update: {
          quantity?: number;
        };
      };

      orders: {
        Row: {
          id: string;
          order_number: string;
          user_id: string;
          status: 'pending_payment' | 'paid' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded' | 'payment_failed';
          subtotal: number;
          shipping_cost: number;
          tax: number;
          discount: number;
          total: number;
          currency: string;
          stripe_payment_intent_id: string | null;
          stripe_charge_id: string | null;
          shipping_full_name: string;
          shipping_phone: string;
          shipping_address_line1: string;
          shipping_address_line2: string | null;
          shipping_city: string;
          shipping_state: string;
          shipping_postal_code: string;
          shipping_country: string;
          tracking_number: string | null;
          tracking_url: string | null;
          shipped_at: string | null;
          delivered_at: string | null;
          customer_notes: string | null;
          admin_notes: string | null;
          metadata: Record<string, unknown>;
          created_at: string;
          updated_at: string;
          paid_at: string | null;
          cancelled_at: string | null;
        };
        Insert: {
          id?: string;
          order_number?: string;
          user_id: string;
          status?: 'pending_payment' | 'paid' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded' | 'payment_failed';
          subtotal: number;
          shipping_cost?: number;
          tax?: number;
          discount?: number;
          total: number;
          currency?: string;
          stripe_payment_intent_id?: string | null;
          stripe_charge_id?: string | null;
          shipping_full_name: string;
          shipping_phone: string;
          shipping_address_line1: string;
          shipping_address_line2?: string | null;
          shipping_city: string;
          shipping_state: string;
          shipping_postal_code: string;
          shipping_country?: string;
          customer_notes?: string | null;
          admin_notes?: string | null;
          metadata?: Record<string, unknown>;
        };
        Update: {
          status?: 'pending_payment' | 'paid' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded' | 'payment_failed';
          stripe_payment_intent_id?: string | null;
          stripe_charge_id?: string | null;
          tracking_number?: string | null;
          tracking_url?: string | null;
          shipped_at?: string | null;
          delivered_at?: string | null;
          admin_notes?: string | null;
          metadata?: Record<string, unknown>;
          paid_at?: string | null;
          cancelled_at?: string | null;
        };
      };

      order_items: {
        Row: {
          id: string;
          order_id: string;
          variant_id: string;
          product_id: string;
          product_name: string;
          variant_name: string;
          sku: string;
          unit_price: number;
          quantity: number;
          line_total: number;
          thumbnail: string | null;
          metadata: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          variant_id: string;
          product_id: string;
          product_name: string;
          variant_name: string;
          sku: string;
          unit_price: number;
          quantity: number;
          line_total: number;
          thumbnail?: string | null;
          metadata?: Record<string, unknown>;
        };
        Update: never;
      };

      notifications: {
        Row: {
          id: string;
          user_id: string | null;
          order_id: string | null;
          type: 'order_confirmation' | 'order_status_change' | 'password_reset' | 'welcome' | 'shipping_update';
          channel: 'email' | 'whatsapp';
          status: 'pending' | 'processing' | 'sent' | 'failed' | 'cancelled';
          recipient: string;
          subject: string | null;
          body: string;
          payload: Record<string, unknown>;
          attempts: number;
          max_attempts: number;
          last_error: string | null;
          next_attempt_at: string | null;
          sent_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          order_id?: string | null;
          type: 'order_confirmation' | 'order_status_change' | 'password_reset' | 'welcome' | 'shipping_update';
          channel: 'email' | 'whatsapp';
          status?: 'pending' | 'processing' | 'sent' | 'failed' | 'cancelled';
          recipient: string;
          subject?: string | null;
          body: string;
          payload?: Record<string, unknown>;
          attempts?: number;
          max_attempts?: number;
          next_attempt_at?: string | null;
        };
        Update: {
          status?: 'pending' | 'processing' | 'sent' | 'failed' | 'cancelled';
          attempts?: number;
          last_error?: string | null;
          next_attempt_at?: string | null;
          sent_at?: string | null;
        };
      };

      webhook_events: {
        Row: {
          id: string;
          event_id: string;
          event_type: string;
          source: string;
          payload: Record<string, unknown>;
          status: 'processing' | 'processed' | 'failed';
          error_message: string | null;
          attempts: number;
          created_at: string;
          processed_at: string | null;
        };
        Insert: {
          id?: string;
          event_id: string;
          event_type: string;
          source?: string;
          payload?: Record<string, unknown>;
          status?: 'processing' | 'processed' | 'failed';
          error_message?: string | null;
          attempts?: number;
        };
        Update: {
          status?: 'processing' | 'processed' | 'failed';
          error_message?: string | null;
          attempts?: number;
          processed_at?: string | null;
        };
      };

      whatsapp_messages_log: {
        Row: {
          message_id: string;
          from_phone: string;
          intent: string | null;
          body_preview: string | null;
          processed_at: string;
        };
        Insert: {
          message_id: string;
          from_phone: string;
          intent?: string | null;
          body_preview?: string | null;
        };
        Update: never;
      };

      audit_log: {
        Row: {
          id: string;
          table_name: string;
          record_id: string;
          action: 'INSERT' | 'UPDATE' | 'DELETE';
          old_data: Record<string, unknown> | null;
          new_data: Record<string, unknown> | null;
          changed_by: string | null;
          ip_address: string | null;
          user_agent: string | null;
          created_at: string;
        };
        Insert: never;
        Update: never;
      };

      order_status_history: {
        Row: {
          id: string;
          order_id: string;
          from_status: string | null;
          to_status: string;
          changed_by: string | null;
          reason: string | null;
          metadata: Record<string, unknown>;
          created_at: string;
        };
        Insert: never;
        Update: never;
      };
    };

    Views: {
      v_products_with_stock: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          category: string;
          base_price: number;
          compare_price: number | null;
          currency: string;
          status: string;
          featured: boolean;
          images: string[];
          thumbnail: string | null;
          tags: string[];
          seo_title: string | null;
          seo_description: string | null;
          metadata: Record<string, unknown>;
          sort_order: number;
          created_at: string;
          updated_at: string;
          total_stock: number;
          available_stock: number;
          active_variants_count: number;
          min_price: number;
          max_price: number;
        };
      };
    };

    Functions: {
      fn_is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      fn_get_variant_price: {
        Args: { v_id: string };
        Returns: number;
      };
      fn_available_stock: {
        Args: { v_id: string };
        Returns: number;
      };
    };
  };
}

/** Helper type para acceso rápido a tablas */
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type TablesInsert<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];

export type TablesUpdate<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
