/*
  # Create testimonials table

  1. New Tables
    - `testimonials`
      - `id` (uuid, primary key)
      - `name` (text, customer name)
      - `position` (text, job title)
      - `company` (text, company name)
      - `image_url` (text, customer photo)
      - `rating` (integer, 1-5 star rating)
      - `testimonial_text` (text, review content)
      - `service_category` (text, service used)
      - `is_featured` (boolean, featured testimonial)
      - `has_video` (boolean, video testimonial available)
      - `video_url` (text, video testimonial URL)
      - `location` (text, customer location)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `testimonials` table
    - Add policy for public read access to approved testimonials
    - Add policy for authenticated admin write access
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  position text NOT NULL,
  company text NOT NULL,
  image_url text DEFAULT '',
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  testimonial_text text NOT NULL,
  service_category text NOT NULL,
  is_featured boolean DEFAULT false,
  has_video boolean DEFAULT false,
  video_url text DEFAULT '',
  location text DEFAULT '',
  is_approved boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Allow public read access to approved testimonials
CREATE POLICY "Public can read approved testimonials"
  ON testimonials
  FOR SELECT
  TO public
  USING (is_approved = true);

-- Allow authenticated admins to manage testimonials
CREATE POLICY "Admins can manage testimonials"
  ON testimonials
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
CREATE INDEX IF NOT EXISTS idx_testimonials_approved ON testimonials(is_approved, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(is_featured) WHERE is_approved = true;
CREATE INDEX IF NOT EXISTS idx_testimonials_service ON testimonials(service_category) WHERE is_approved = true;

-- Insert sample testimonials
INSERT INTO testimonials (name, position, company, image_url, rating, testimonial_text, service_category, is_featured, has_video, location, is_approved) VALUES
  (
    'Sarah Mitchell',
    'CEO',
    'TechStart Inc.',
    'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
    5,
    'GreenDelivery transformed our logistics completely. Their carbon-neutral approach aligns perfectly with our company values. The real-time tracking and electric fleet have reduced our environmental impact by 60%.',
    'Business Logistics',
    true,
    true,
    'San Francisco, CA',
    true
  ),
  (
    'Marcus Johnson',
    'Restaurant Owner',
    'Farm Fresh Bistro',
    'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300',
    5,
    'The food delivery service is exceptional. Our customers love the biodegradable packaging, and the 30-minute delivery window has increased our sales by 40%. Truly sustainable and efficient.',
    'Food Delivery',
    true,
    true,
    'Portland, OR',
    true
  ),
  (
    'Dr. Emily Carter',
    'Clinic Director',
    'HealthFirst Medical',
    'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=300',
    5,
    'Their eco-friendly cleaning services exceed medical standards. The non-toxic products ensure patient safety while maintaining the highest cleanliness levels. Our staff allergies have disappeared.',
    'Medical Cleaning',
    true,
    false,
    'Seattle, WA',
    true
  ),
  (
    'James Rodriguez',
    'Operations Manager',
    'Global Manufacturing Co.',
    'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
    5,
    'International shipping made simple. The AI-powered route optimization and customs support saved us 3 weeks per shipment. Their tracking system gives us complete visibility.',
    'International Logistics',
    true,
    true,
    'Austin, TX',
    true
  ),
  (
    'Lisa Chen',
    'Homeowner',
    'Satisfied Customer',
    'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
    5,
    'Moving day was stress-free with their electric trucks and careful handling. Everything arrived perfectly, and knowing it was carbon-neutral made us feel great about our choice.',
    'Residential Moving',
    false,
    false,
    'Denver, CO',
    true
  );