/*
  # Create services table

  1. New Tables
    - `services`
      - `id` (uuid, primary key)
      - `name` (text, service name)
      - `description` (text, service description)
      - `category` (text, service category)
      - `price_starting_at` (decimal, starting price)
      - `features` (jsonb, array of features)
      - `is_active` (boolean, service availability)
      - `icon_name` (text, lucide icon name)
      - `color_scheme` (text, color theme)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `services` table
    - Add policy for public read access
    - Add policy for authenticated admin write access
*/

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  price_starting_at decimal(10,2) DEFAULT 0.00,
  features jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  icon_name text DEFAULT 'package',
  color_scheme text DEFAULT 'emerald',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active services
CREATE POLICY "Public can read active services"
  ON services
  FOR SELECT
  TO public
  USING (is_active = true);

-- Allow authenticated users with admin role to manage services
CREATE POLICY "Admins can manage services"
  ON services
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Insert sample services data
INSERT INTO services (name, description, category, price_starting_at, features, icon_name, color_scheme) VALUES
  ('Residential Moving', 'Eco-friendly home and apartment moves with zero-emission vehicles', 'moving', 299.99, '["Electric truck fleet", "Biodegradable packing materials", "Professional moving crew", "Insurance coverage"]', 'home', 'emerald'),
  ('Commercial Logistics', 'Smart route optimization and real-time tracking for business shipping', 'logistics', 199.99, '["AI-powered routing", "Real-time GPS tracking", "Same-day delivery", "Bulk shipping discounts"]', 'truck', 'teal'),
  ('Food Delivery', 'Farm-to-table delivery with biodegradable packaging and electric bikes', 'food', 4.99, '["30-minute delivery", "Biodegradable packaging", "Temperature control", "Local restaurant partners"]', 'utensils-crossed', 'lime'),
  ('Office Cleaning', '100% eco-friendly commercial cleaning with non-toxic products', 'cleaning', 149.99, '["Non-toxic cleaning products", "HEPA air filtration", "Waste management", "Flexible scheduling"]', 'building', 'emerald'),
  ('Residential Cleaning', 'Complete home cleaning with natural, plant-based solutions', 'cleaning', 89.99, '["Plant-based cleaners", "Deep sanitization", "Window cleaning", "Carpet care"]', 'sparkles', 'teal'),
  ('International Shipping', 'Global delivery network with customs support and carbon offsets', 'logistics', 49.99, '["Worldwide coverage", "Customs clearance", "Carbon offset included", "Multi-language support"]', 'globe', 'cyan');