/*
  # Create blog posts table

  1. New Tables
    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text, post title)
      - `slug` (text, URL slug, unique)
      - `excerpt` (text, short description)
      - `content` (text, full post content)
      - `category` (text, post category)
      - `tags` (jsonb, array of tags)
      - `author_name` (text, author name)
      - `author_avatar` (text, author image URL)
      - `featured_image` (text, featured image URL)
      - `is_published` (boolean, publication status)
      - `is_featured` (boolean, featured post)
      - `read_time_minutes` (integer, estimated read time)
      - `published_at` (timestamp, publication date)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `blog_posts` table
    - Add policy for public read access to published posts
    - Add policy for authenticated admin write access
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL DEFAULT '',
  category text NOT NULL,
  tags jsonb DEFAULT '[]'::jsonb,
  author_name text NOT NULL,
  author_avatar text DEFAULT '',
  featured_image text DEFAULT '',
  is_published boolean DEFAULT false,
  is_featured boolean DEFAULT false,
  read_time_minutes integer DEFAULT 5,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published posts
CREATE POLICY "Public can read published blog posts"
  ON blog_posts
  FOR SELECT
  TO public
  USING (is_published = true);

-- Allow authenticated admins to manage blog posts
CREATE POLICY "Admins can manage blog posts"
  ON blog_posts
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category) WHERE is_published = true;
CREATE INDEX IF NOT EXISTS idx_blog_posts_featured ON blog_posts(is_featured) WHERE is_published = true;

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, category, tags, author_name, author_avatar, featured_image, is_published, is_featured, read_time_minutes, published_at) VALUES
  (
    'The Future of Carbon-Neutral Delivery: Electric Fleet Revolution',
    'carbon-neutral-delivery-electric-fleet',
    'Discover how our transition to 87% electric vehicles is transforming the logistics industry and reducing carbon emissions.',
    'Our journey toward carbon-neutral delivery represents a fundamental shift in how logistics companies approach environmental responsibility. With 87% of our fleet now running on clean electricity, we have reduced our carbon footprint by over 60% while maintaining the same level of service excellence our customers expect. This transformation required significant investment in charging infrastructure, driver training, and route optimization technology. The results speak for themselves: quieter neighborhoods, cleaner air, and a sustainable business model that proves environmental responsibility and profitability can go hand in hand.',
    'sustainability',
    '["electric vehicles", "carbon neutral", "green logistics", "sustainability"]',
    'Sarah Chen',
    'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=800',
    true,
    true,
    8,
    '2025-01-15'
  ),
  (
    'AI-Powered Route Optimization: Reducing Delivery Times by 40%',
    'ai-route-optimization-delivery-times',
    'Learn about our machine learning algorithms that analyze traffic patterns, weather conditions, and package priorities.',
    'Artificial intelligence is revolutionizing logistics by enabling smarter, more efficient delivery routes. Our proprietary ML algorithms process millions of data points daily, including real-time traffic conditions, weather forecasts, package weights and dimensions, delivery time windows, and historical performance data. The result is a 40% reduction in average delivery times and a 25% decrease in fuel consumption. Our AI system continuously learns and adapts, becoming more efficient with each delivery. This technology not only benefits our customers through faster service but also reduces our environmental impact by minimizing unnecessary miles driven.',
    'technology',
    '["AI", "machine learning", "route optimization", "efficiency"]',
    'Marcus Rodriguez',
    'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/63611/pexels-photo-63611.jpeg?auto=compress&cs=tinysrgb&w=800',
    true,
    false,
    6,
    '2025-01-12'
  ),
  (
    'Sustainable Packaging Revolution: From Plastic to Plants',
    'sustainable-packaging-plastic-to-plants',
    'Exploring our new biodegradable packaging solutions made from agricultural waste and innovative plant-based materials.',
    'The packaging industry is undergoing a green transformation, and we are at the forefront of this change. Our new biodegradable packaging is made from agricultural waste products that would otherwise end up in landfills. These materials break down completely within 90 days in composting conditions, leaving no harmful residues. We have partnered with local farms to source wheat straw, corn husks, and other organic waste materials. The packaging performs as well as traditional plastic alternatives while supporting the circular economy. Our customers report high satisfaction with the durability and eco-friendliness of our new packaging solutions.',
    'sustainability',
    '["packaging", "biodegradable", "plant-based", "waste reduction"]',
    'Dr. Emily Watson',
    'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/4992828/pexels-photo-4992828.jpeg?auto=compress&cs=tinysrgb&w=800',
    true,
    false,
    5,
    '2025-01-10'
  );