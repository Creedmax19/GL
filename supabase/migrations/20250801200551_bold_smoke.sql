/*
  # Create sustainability stats table

  1. New Tables
    - `sustainability_stats`
      - `id` (uuid, primary key)
      - `metric_name` (text, stat name)
      - `current_value` (decimal, current metric value)
      - `target_value` (decimal, target metric value)
      - `unit` (text, measurement unit)
      - `category` (text, stat category)
      - `description` (text, stat description)
      - `icon_name` (text, lucide icon name)
      - `color_scheme` (text, display color)
      - `is_active` (boolean, display status)
      - `display_order` (integer, sort order)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `sustainability_stats` table
    - Add policy for public read access to active stats
    - Add policy for authenticated admin write access
*/

CREATE TABLE IF NOT EXISTS sustainability_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name text NOT NULL,
  current_value decimal(12,3) NOT NULL DEFAULT 0.000,
  target_value decimal(12,3) DEFAULT 0.000,
  unit text NOT NULL DEFAULT 'count',
  category text NOT NULL,
  description text NOT NULL,
  icon_name text DEFAULT 'activity',
  color_scheme text DEFAULT 'emerald',
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE sustainability_stats ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active stats
CREATE POLICY "Public can read active sustainability stats"
  ON sustainability_stats
  FOR SELECT
  TO public
  USING (is_active = true);

-- Allow authenticated admins to manage stats
CREATE POLICY "Admins can manage sustainability stats"
  ON sustainability_stats
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_sustainability_stats_active ON sustainability_stats(is_active, display_order);

-- Insert sample sustainability statistics
INSERT INTO sustainability_stats (metric_name, current_value, target_value, unit, category, description, icon_name, color_scheme, display_order) VALUES
  ('Electric Fleet Percentage', 87.0, 100.0, '%', 'fleet', 'Percentage of delivery vehicles running on clean electricity', 'zap', 'yellow', 1),
  ('CO2 Offset', 12.5, 15.0, 'K tons', 'emissions', 'Total carbon dioxide offset through our green initiatives', 'leaf', 'emerald', 2),
  ('Trees Planted', 2500.0, 5000.0, 'trees', 'reforestation', 'Trees planted through our reforestation partnership program', 'tree-pine', 'green', 3),
  ('Renewable Energy', 94.0, 100.0, '%', 'energy', 'Facilities powered by solar and wind renewable energy', 'recycle', 'blue', 4),
  ('Waste Diverted', 8.2, 12.0, 'K tons', 'waste', 'Waste diverted from landfills through recycling programs', 'trash-2', 'teal', 5),
  ('Clean Water Saved', 450.0, 600.0, 'K gallons', 'water', 'Water saved through eco-friendly cleaning processes', 'droplets', 'cyan', 6);