# Supabase Setup Guide

This guide will help you set up and configure Supabase for the GL Grün Logistics project.

## Prerequisites

1. Node.js (v14 or later)
2. npm or yarn
3. A Supabase account (https://supabase.com/)

## Setup Instructions

### 1. Create a new Supabase project

1. Go to [Supabase](https://supabase.com/) and sign in
2. Click "New Project"
3. Fill in your project details and create the project
4. Wait for the project to be provisioned

### 2. Set up environment variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your Supabase project credentials:
   ```env
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

   You can find these values in your Supabase project settings under Project Settings > API.

### 3. Run database migrations

1. Install the Supabase CLI (if not already installed):
   ```bash
   npm install -g supabase
   ```

2. Log in to the Supabase CLI:
   ```bash
   supabase login
   ```

3. Link your local project to your Supabase project:
   ```bash
   cd supabase
   supabase link --project-ref your-project-ref
   ```
   (You can find your project ref in your Supabase project settings)

4. Push your database migrations:
   ```bash
   supabase db push
   ```

### 4. Install dependencies

Make sure you have all the required dependencies installed:

```bash
npm install @supabase/supabase-js
```

## Using the Database

### Available Tables

1. `services` - Information about the services offered
2. `blog_posts` - Blog posts for the website
3. `testimonials` - Customer testimonials
4. `quotes` - Customer quotes and requests
5. `sustainability_stats` - Sustainability metrics and statistics

### Example Queries

#### Get all active services
```typescript
import { db } from './lib/db.queries';

const services = await db.getAll('services', '*', { is_active: true });
```

#### Get a single blog post by slug
```typescript
const post = await db.query('blog_posts', {
  filters: { slug: 'carbon-neutral-delivery-electric-fleet' },
  select: 'title, excerpt, content, published_at, author_name',
});
```

#### Insert a new quote
```typescript
const newQuote = await db.insert('quotes', {
  customer_name: 'John Doe',
  customer_email: 'john@example.com',
  service_type: 'Residential Moving',
  pickup_address: '123 Main St',
  delivery_address: '456 Oak Ave',
  status: 'pending',
});
```

#### Update a testimonial
```typescript
const updatedTestimonial = await db.update('testimonials', 'some-uuid', {
  is_approved: true,
  is_featured: true,
});
```

## Security

- Row Level Security (RLS) is enabled on all tables
- Public access is restricted to read-only operations
- Only authenticated users with admin role can modify data
- API keys should be kept secure and never committed to version control

## Troubleshooting

### Connection Issues
- Verify your `.env` file has the correct Supabase URL and Anon Key
- Check that your Supabase project is running and accessible
- Ensure CORS is properly configured in your Supabase project settings

### Database Errors
- Check the browser console for specific error messages
- Verify that your database migrations have been applied
- Check the Supabase dashboard for any service alerts

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client Reference](https://supabase.com/docs/reference/javascript/initializing)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
