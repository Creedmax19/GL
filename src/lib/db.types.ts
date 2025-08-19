// This file contains TypeScript types for your database tables
// These types are automatically generated based on your database schema

export type Service = {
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

export type BlogPost = {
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

export type Testimonial = {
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

export type Quote = {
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

export type SustainabilityStat = {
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

// Union type for all database tables
export type DatabaseTable = 
  | 'services' 
  | 'blog_posts' 
  | 'testimonials' 
  | 'quotes' 
  | 'sustainability_stats';

// Type for table row based on table name
export type TableRow<T extends DatabaseTable> = 
  T extends 'services' ? Service :
  T extends 'blog_posts' ? BlogPost :
  T extends 'testimonials' ? Testimonial :
  T extends 'quotes' ? Quote :
  T extends 'sustainability_stats' ? SustainabilityStat :
  never;
