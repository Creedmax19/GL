/*
  # Create quotes table

  1. New Tables
    - `quotes`
      - `id` (uuid, primary key)
      - `customer_name` (text, customer name)
      - `customer_email` (text, customer email)
      - `customer_phone` (text, customer phone)
      - `service_type` (text, requested service)
      - `pickup_address` (text, pickup location)
      - `delivery_address` (text, delivery location)
      - `package_details` (jsonb, package information)
      - `preferred_date` (date, preferred service date)
      - `estimated_price` (decimal, calculated quote)
      - `status` (text, quote status)
      - `notes` (text, additional notes)
      - `carbon_offset_tons` (decimal, estimated CO2 offset)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `quotes` table
    - Add policy for authenticated users to read their own quotes
    - Add policy for authenticated admins to manage all quotes
*/

CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text DEFAULT '',
  service_type text NOT NULL,
  pickup_address text NOT NULL,
  delivery_address text NOT NULL,
  package_details jsonb DEFAULT '{}'::jsonb,
  preferred_date date DEFAULT CURRENT_DATE,
  estimated_price decimal(10,2) DEFAULT 0.00,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'completed', 'cancelled')),
  notes text DEFAULT '',
  carbon_offset_tons decimal(8,3) DEFAULT 0.000,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

-- Allow customers to read their own quotes
CREATE POLICY "Customers can read own quotes"
  ON quotes
  FOR SELECT
  TO authenticated
  USING (customer_email = auth.jwt()->>'email');

-- Allow anyone to create quotes
CREATE POLICY "Anyone can create quotes"
  ON quotes
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Allow authenticated admins to manage all quotes
CREATE POLICY "Admins can manage all quotes"
  ON quotes
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_quotes_customer_email ON quotes(customer_email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quotes_service_type ON quotes(service_type, created_at DESC);