import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Export database types
export type Tables = {
  services: {
    Row: {
      id: string;
      name: string;
      description: string;
      category: string;
      price_starting_at: number;
      features: string[];
      is_active: boolean;
      icon_name: string;
      color_scheme: string;
      created_at: string;
      updated_at: string;
    };
  };
  blog_posts: {
    Row: {
      id: string;
      title: string;
      slug: string;
      excerpt: string;
      content: string;
      category: string;
      tags: string[];
      author_name: string;
      author_avatar: string;
      featured_image: string;
      is_published: boolean;
      is_featured: boolean;
      read_time_minutes: number;
      published_at: string;
      created_at: string;
      updated_at: string;
    };
  };
  testimonials: {
    Row: {
      id: string;
      name: string;
      position: string;
      company: string;
      image_url: string;
      rating: number;
      testimonial_text: string;
      service_category: string;
      is_featured: boolean;
      has_video: boolean;
      video_url: string;
      location: string;
      is_approved: boolean;
      created_at: string;
      updated_at: string;
    };
  };
  quotes: {
    Row: {
      id: string;
      customer_name: string;
      customer_email: string;
      customer_phone: string;
      service_type: string;
      pickup_address: string;
      delivery_address: string;
      package_details: Record<string, unknown>;
      preferred_date: string;
      estimated_price: number;
      status: 'pending' | 'approved' | 'completed' | 'cancelled';
      notes: string;
      carbon_offset_tons: number;
      created_at: string;
      updated_at: string;
    };
  };
  sustainability_stats: {
    Row: {
      id: string;
      metric_name: string;
      current_value: number;
      target_value: number;
      unit: string;
      category: string;
      description: string;
      icon_name: string;
      color_scheme: string;
      is_active: boolean;
      display_order: number;
      created_at: string;
      updated_at: string;
    };
  };
};

export type TableName = keyof Tables;
export type TableRow<T extends TableName> = Tables[T]['Row'];

// Helper functions for common operations
export const getTable = <T extends TableName>(tableName: T) => {
  return supabase.from(tableName);
};

export const getSingle = async <T extends TableName>(
  tableName: T,
  id: string
) => {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data as TableRow<T>;
};

export const getAll = async <T extends TableName>(
  tableName: T,
  columns = '*'
) => {
  const { data, error } = await supabase
    .from(tableName)
    .select(columns);
    
  if (error) throw error;
  return data as TableRow<T>[];
};

export const insert = async <T extends TableName>(
  tableName: T,
  row: Omit<TableRow<T>, 'id' | 'created_at' | 'updated_at'>
) => {
  const { data, error } = await supabase
    .from(tableName)
    .insert(row)
    .select()
    .single();
    
  if (error) throw error;
  return data as TableRow<T>;
};

export const update = async <T extends TableName>(
  tableName: T,
  id: string,
  updates: Partial<TableRow<T>>
) => {
  const { data, error } = await supabase
    .from(tableName)
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data as TableRow<T>;
};

export const remove = async <T extends TableName>(tableName: T, id: string) => {
  const { error } = await supabase
    .from(tableName)
    .delete()
    .eq('id', id);
    
  if (error) throw error;
  return true;
};
