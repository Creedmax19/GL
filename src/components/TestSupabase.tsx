import { useEffect, useState } from 'react';
import { db } from '../lib/db.queries';
import type { Service, Testimonial, BlogPost, Quote, SustainabilityStat } from '../lib/db.types';
import { supabase } from '../lib/supabase';

export default function TestSupabase() {
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [sustainabilityStats, setSustainabilityStats] = useState<SustainabilityStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('overview');

  useEffect(() => {
    const testConnection = async () => {
      try {
        setLoading(true);
        
        // First, test if we can connect to Supabase
        const { data: authData, error: authError } = await supabase.auth.getSession();
        
        if (authError) {
          throw new Error(`Connection failed: ${authError.message}`);
        }
        
        // If we get here, connection is successful
        setError(null);
        
        // Now try to fetch data (tables might not exist yet)
        try {
          // Fetch all tables in parallel
          const [
            servicesData, 
            testimonialsData, 
            blogPostsData, 
            quotesData, 
            statsData
          ] = await Promise.all([
            db.getAll('services', '*', { is_active: true }),
            db.getAll('testimonials', '*', { is_approved: true }),
            db.getAll('blog_posts', '*', { is_published: true }),
            db.getAll('quotes', '*'),
            db.getAll('sustainability_stats', '*', { is_active: true })
          ]);
          
          setServices(servicesData);
          setTestimonials(testimonialsData);
          setBlogPosts(blogPostsData);
          setQuotes(quotesData);
          setSustainabilityStats(statsData);
          
        } catch (dbError) {
          console.log('Some database tables may not exist yet - this is expected if you haven\'t run migrations yet');
          console.error('Database error:', dbError);
        }
        
      } catch (err) {
        console.error('Connection error:', err);
        setError(`Connection error: ${err instanceof Error ? err.message : String(err)}`);
      } finally {
        setLoading(false);
      }
    };

    testConnection();
  }, []);

  if (loading) {
    return (
      <div className="p-4 bg-blue-50 text-blue-800 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Testing Supabase Connection...</h2>
        <p>Connecting to the database...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-800 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Connection Error</h2>
        <p className="mb-4">{error}</p>
        <div className="bg-red-100 p-3 rounded">
          <p className="font-semibold">Troubleshooting steps:</p>
          <ol className="list-decimal list-inside mt-2 space-y-1">
            <li>Verify your Supabase URL and Anon Key in the .env file</li>
            <li>Check if your Supabase project is running and accessible</li>
            <li>Ensure CORS is properly configured in your Supabase project settings</li>
          </ol>
        </div>
      </div>
    );
  }

  // Helper function to render data preview
  const renderDataPreview = (data: any[], maxItems: number = 3) => {
    if (data.length === 0) return <p className="text-sm text-gray-500 italic">No data available</p>;
    
    return (
      <div className="space-y-2">
        {data.slice(0, maxItems).map((item, index) => (
          <div key={item.id || index} className="p-2 bg-gray-50 rounded text-sm overflow-x-auto">
            <pre className="whitespace-pre-wrap break-words">
              {JSON.stringify(item, null, 2)}
            </pre>
          </div>
        ))}
        {data.length > maxItems && (
          <p className="text-xs text-gray-500 mt-1">+ {data.length - maxItems} more items</p>
        )}
      </div>
    );
  };

  // Calculate totals
  const tableStats = [
    { name: 'Services', count: services.length },
    { name: 'Testimonials', count: testimonials.length },
    { name: 'Blog Posts', count: blogPosts.length },
    { name: 'Quotes', count: quotes.length },
    { name: 'Sustainability Stats', count: sustainabilityStats.length },
  ];

  return (
    <div className="space-y-6">
      <div className="p-4 bg-green-50 text-green-800 rounded-lg">
        <h2 className="text-xl font-bold mb-2">✅ Connection Successful!</h2>
        <p>Successfully connected to your Supabase database.</p>
        
        {tableStats.every(stat => stat.count === 0) && (
          <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded border border-yellow-200">
            <p className="font-medium">No data found - Database tables may not be created yet</p>
            <p className="text-sm mt-1">Run the database migrations to create the required tables.</p>
            <div className="mt-2 p-2 bg-white rounded text-sm font-mono overflow-x-auto">
              <p># Install Supabase CLI if you haven't:</p>
              <p className="ml-4">npm install -g supabase</p>
              <p># Then run migrations:</p>
              <p className="ml-4">cd supabase</p>
              <p className="ml-4">supabase db push</p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-emerald-500 text-emerald-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          {['services', 'testimonials', 'blog_posts', 'quotes', 'sustainability_stats'].map((table) => (
            <button
              key={table}
              onClick={() => setActiveTab(table)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === table
                  ? 'border-emerald-500 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {table.replace('_', ' ')}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Database Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tableStats.map((stat) => (
                <div key={stat.name} className="border rounded-lg p-4 bg-white shadow-sm">
                  <h4 className="font-medium text-gray-900">{stat.name}</h4>
                  <p className="text-2xl font-bold mt-1">{stat.count}</p>
                  <p className="text-xs text-gray-500 mt-1">records</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services ({services.length})</h3>
            {renderDataPreview(services)}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Testimonials ({testimonials.length})</h3>
            {renderDataPreview(testimonials)}
          </div>
        )}

        {activeTab === 'blog_posts' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Blog Posts ({blogPosts.length})</h3>
            {renderDataPreview(blogPosts)}
          </div>
        )}

        {activeTab === 'quotes' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quotes ({quotes.length})</h3>
            {renderDataPreview(quotes)}
          </div>
        )}

        {activeTab === 'sustainability_stats' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Sustainability Stats ({sustainabilityStats.length})</h3>
            {renderDataPreview(sustainabilityStats)}
          </div>
        )}
      </div>

      {/* Raw Data Toggle */}
      <details className="mt-8 border rounded-lg overflow-hidden">
        <summary className="px-4 py-3 bg-gray-50 font-medium cursor-pointer">
          View Raw Data (for debugging)
        </summary>
        <div className="p-4 bg-white border-t">
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-2">Services</h4>
              <pre className="text-xs p-2 bg-gray-50 rounded overflow-auto max-h-60">
                {JSON.stringify(services, null, 2)}
              </pre>
            </div>
            <div>
              <h4 className="font-medium mb-2">Testimonials</h4>
              <pre className="text-xs p-2 bg-gray-50 rounded overflow-auto max-h-60">
                {JSON.stringify(testimonials, null, 2)}
              </pre>
            </div>
            <div>
              <h4 className="font-medium mb-2">Blog Posts</h4>
              <pre className="text-xs p-2 bg-gray-50 rounded overflow-auto max-h-60">
                {JSON.stringify(blogPosts, null, 2)}
              </pre>
            </div>
            <div>
              <h4 className="font-medium mb-2">Quotes</h4>
              <pre className="text-xs p-2 bg-gray-50 rounded overflow-auto max-h-60">
                {JSON.stringify(quotes, null, 2)}
              </pre>
            </div>
            <div>
              <h4 className="font-medium mb-2">Sustainability Stats</h4>
              <pre className="text-xs p-2 bg-gray-50 rounded overflow-auto max-h-60">
                {JSON.stringify(sustainabilityStats, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </details>
    </div>
  );
}
