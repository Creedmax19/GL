import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../lib/db.types';
import { Plus, Trash2, Edit, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface BlogManagerProps {
  language: 'de' | 'en';
}

type BlogFormData = Omit<BlogPost, 'id' | 'created_at' | 'updated_at' | 'published_at'>;

interface Translation {
  blogManagement: string;
  newPost: string;
  editPost: string;
  noPosts: string;
  createFirstPost: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  commaSeparated: string;
  author: string;
  featuredImage: string;
  published: string;
  featured: string;
  readTime: string;
  cancel: string;
  save: string;
  update: string;
  delete: string;
  confirmDelete: string;
  saving: string;
  loading: string;
  error: string;
  success: string;
  postCreated: string;
  postUpdated: string;
  postDeleted: string;
  lastUpdated: string;
  categories: {
    sustainability: string;
    logistics: string;
    cleaning: string;
    company: string;
    [key: string]: string;
  };
  status: {
    draft: string;
    published: string;
  };
  placeholders: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    tags: string;
    author: string;
    image: string;
  };
}

const translations = {
  de: {
    blogManagement: 'Blog Verwaltung',
    newPost: 'Neuer Beitrag',
    editPost: 'Beitrag bearbeiten',
    noPosts: 'Keine Beiträge gefunden.',
    createFirstPost: 'Erstellen Sie Ihren ersten Beitrag',
    title: 'Titel',
    slug: 'URL-Slug',
    excerpt: 'Auszug',
    content: 'Inhalt',
    category: 'Kategorie',
    tags: 'Tags',
    commaSeparated: 'durch Kommas getrennt',
    author: 'Autor',
    featuredImage: 'Hauptbild',
    published: 'Veröffentlicht',
    featured: 'Hervorgehoben',
    readTime: 'Lesezeit (Minuten)',
    cancel: 'Abbrechen',
    save: 'Speichern',
    update: 'Aktualisieren',
    delete: 'Löschen',
    confirmDelete: 'Möchten Sie diesen Beitrag wirklich löschen?',
    saving: 'Speichern...',
    loading: 'Laden...',
    error: 'Fehler',
    success: 'Erfolg',
    postCreated: 'Beitrag erfolgreich erstellt',
    postUpdated: 'Beitrag erfolgreich aktualisiert',
    postDeleted: 'Beitrag erfolgreich gelöscht',
    lastUpdated: 'Aktualisiert',
    categories: {
      sustainability: 'Nachhaltigkeit',
      logistics: 'Logistik',
      cleaning: 'Reinigung',
      company: 'Unternehmen',
    },
    status: {
      draft: 'Entwurf',
      published: 'Veröffentlicht',
    },
    placeholders: {
      title: 'Titel eingeben',
      slug: 'url-freundlicher-titel',
      excerpt: 'Kurze Zusammenfassung des Beitrags...',
      content: 'Schreiben Sie hier Ihren Beitrag...',
      tags: 'nachhaltigkeit, logistik, umweltfreundlich',
      author: 'Autor Name',
      image: 'https://beispiel.de/bild.jpg',
    },
  },
  en: {
    blogManagement: 'Blog Management',
    newPost: 'New Post',
    editPost: 'Edit Post',
    noPosts: 'No posts found.',
    createFirstPost: 'Create your first post',
    title: 'Title',
    slug: 'URL Slug',
    excerpt: 'Excerpt',
    content: 'Content',
    category: 'Category',
    tags: 'Tags',
    commaSeparated: 'comma-separated',
    author: 'Author',
    featuredImage: 'Featured Image',
    published: 'Published',
    featured: 'Featured',
    readTime: 'Read Time (minutes)',
    cancel: 'Cancel',
    save: 'Save',
    update: 'Update',
    delete: 'Delete',
    confirmDelete: 'Are you sure you want to delete this post?',
    saving: 'Saving...',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    postCreated: 'Post created successfully',
    postUpdated: 'Post updated successfully',
    postDeleted: 'Post deleted successfully',
    lastUpdated: 'Last updated',
    categories: {
      sustainability: 'Sustainability',
      logistics: 'Logistics',
      cleaning: 'Cleaning',
      company: 'Company',
    },
    status: {
      draft: 'Draft',
      published: 'Published',
    },
    placeholders: {
      title: 'Enter title',
      slug: 'url-friendly-title',
      excerpt: 'Brief summary of the post...',
      content: 'Write your post content here...',
      tags: 'sustainability, logistics, eco-friendly',
      author: 'Author name',
      image: 'https://example.com/image.jpg',
    },
  },
} as const;

  // Notification component for showing success/error messages
const Notification = ({ message, type }: { message: string; type: 'success' | 'error' }) => (
  <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
    type === 'success' ? 'bg-green-500' : 'bg-red-500'
  } text-white`}>
    <div className="flex items-center">
      {type === 'success' ? (
        <CheckCircle className="h-5 w-5 mr-2" />
      ) : (
        <AlertCircle className="h-5 w-5 mr-2" />
      )}
      <span>{message}</span>
    </div>
  </div>
);

export default function BlogManager({ language = 'de' }: BlogManagerProps) {
  // State management
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<BlogFormData>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'sustainability',
    tags: [],
    author_name: 'Admin',
    author_avatar: '',
    featured_image: '',
    is_published: false,
    is_featured: false,
    read_time_minutes: 5,
  });
  
  const { user } = useAuth();
  const t = translations[language];
  
  // Show notification and auto-hide after 3 seconds
  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle input changes with proper type safety
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, type } = e.target;
    const target = e.target as HTMLInputElement;
    
    setFormData(prev => {
      // Handle different input types
      if (type === 'checkbox') {
        return {
          ...prev,
          [name]: target.checked
        };
      } else if (name === 'read_time_minutes') {
        return {
          ...prev,
          [name]: parseInt(target.value, 10) || 5
        };
      } else if (name === 'tags') {
        const tags = target.value
          .split(',')
          .map(tag => tag.trim())
          .filter(Boolean);
        return {
          ...prev,
          tags
        };
      } else {
        return {
          ...prev,
          [name]: target.value
        };
      }
    });

    // Clear error for this field if it exists
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof typeof newErrors];
        return newErrors;
      });
    }
  };

  // Generate URL-friendly slug from title
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-');
  };

  // Handle title change to auto-generate slug
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData(prev => ({
      ...prev,
      title,
      slug: !editingId ? generateSlug(title) : prev.slug
    }));
  };

  // Validate form data
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      errors.title = t.placeholders.title;
    }
    if (!formData.content?.trim()) {
      errors.content = t.placeholders.content;
    }
    if (!formData.slug?.trim()) {
      errors.slug = t.placeholders.slug;
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Fetch blog posts
  const fetchBlogPosts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      showNotification(
        `${t.error}: ${error instanceof Error ? error.message : 'Failed to load posts'}`,
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Update an existing blog post
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingId || !validateForm()) return;

    try {
      setIsSaving(true);

      const postData = {
        ...formData,
        updated_at: new Date().toISOString(),
        published_at: formData.is_published 
          ? formData.published_at || new Date().toISOString()
          : null,
      };

      const { error } = await supabase
        .from('blog_posts')
        .update(postData)
        .eq('id', editingId);

      if (error) throw error;

      await fetchBlogPosts();
      setNotification({ message: t.postUpdated, type: 'success' });
      cancelEditing();
    } catch (error) {
      console.error('Error updating blog post:', error);
      setNotification({
        message: `${t.error}: ${error instanceof Error ? error.message : 'Failed to update post'}`,
        type: 'error'
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Delete a post
  const handleDelete = async (id: string) => {
    if (!window.confirm(t.confirmDelete)) return;

    try {
      setIsSaving(true);
      const { error } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setNotification({ message: t.postDeleted, type: 'success' });
      await fetchBlogPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
      setNotification({ message: `${t.error}: ${error instanceof Error ? error.message : 'Failed to delete post'}`, type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  // Start editing a post
  const startEditing = (post: BlogPost) => {
    setFormData({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tags: [...(post.tags || [])],
      author_name: post.author_name,
      author_avatar: post.author_avatar || '',
      featured_image: post.featured_image || '',
      is_published: post.is_published,
      is_featured: post.is_featured || false,
      read_time_minutes: post.read_time_minutes || 5,
    });
    setEditingId(post.id);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel editing and reset form
  const cancelEditing = () => {
    setFormData({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: 'sustainability',
      tags: [],
      author_name: user?.user_metadata?.full_name || 'Admin',
      author_avatar: user?.user_metadata?.avatar_url || '',
      featured_image: '',
      is_published: false,
      is_featured: false,
      read_time_minutes: 5,
    });
    setEditingId(null);
    setIsAdding(false);
    setFormErrors({});
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center">
          <Loader2 className="w-12 h-12 animate-spin text-emerald-500 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{t.loading}...</p>
        </div>
      </div>
    );
  }

  // Main render
  return (
    <div className="container mx-auto px-4 py-8">
      {notification && (
        <Notification message={notification.message} type={notification.type} />
      )}

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">{t.blogManagement}</h1>
        {!isAdding && (
          <button
            onClick={() => {
              cancelEditing();
              setIsAdding(true);
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center"
            disabled={isSaving}
          >
            <Plus className="mr-2 h-5 w-5" />
            {t.newPost}
          </button>
        )}
      </div>

      {isAdding ? (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-6">
            {editingId ? t.editPost : t.newPost}
          </h2>
          
          <form onSubmit={editingId ? handleUpdate : handleCreate}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.title} *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title || ''}
                  onChange={handleTitleChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  placeholder={t.placeholders.title}
                  required
                />
                {formErrors.title && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.title}</p>
                )}
              </div>

              {/* Slug */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.slug} *
                </label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug || ''}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  placeholder={t.placeholders.slug}
                  required
                />
                {formErrors.slug && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.slug}</p>
                )}
              </div>

              {/* Content */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.content} *
                </label>
                <textarea
                  name="content"
                  value={formData.content || ''}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  placeholder={t.placeholders.content}
                  required
                />
                {formErrors.content && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.content}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.category}
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                >
                  {Object.entries(t.categories).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              {/* Read Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.readTime}
                </label>
                <input
                  type="number"
                  name="read_time_minutes"
                  min="1"
                  value={formData.read_time_minutes || 5}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
              </div>

              {/* Tags */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.tags} <span className="text-xs text-gray-500">({t.commaSeparated})</span>
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags?.join(', ') || ''}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  placeholder={t.placeholders.tags}
                />
              </div>

              {/* Featured Image */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.featuredImage}
                </label>
                <input
                  type="url"
                  name="featured_image"
                  value={formData.featured_image || ''}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  placeholder={t.placeholders.image}
                />
              </div>

              {/* Checkboxes */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_published"
                    name="is_published"
                    checked={formData.is_published || false}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_published" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    {t.published}
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_featured"
                    name="is_featured"
                    checked={formData.is_featured || false}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_featured" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    {t.featured}
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3 md:col-span-2">
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  disabled={isSaving}
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <span className="flex items-center">
                      <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                      {t.saving}
                    </span>
                  ) : editingId ? (
                    t.update
                  ) : (
                    t.save
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">{t.noPosts}</p>
          <button
            onClick={() => setIsAdding(true)}
            className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md"
          >
            {t.createFirstPost}
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {posts.map((post) => (
              <li key={post.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      {post.title}
                    </h3>
                    <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400 space-x-4">
                      <span className="capitalize">{t.categories[post.category as keyof typeof t.categories] || post.category}</span>
                      <span>•</span>
                      <span>{post.read_time_minutes || 5} {t.readTime}</span>
                      <span>•</span>
                      <span>{post.is_published ? t.status.published : t.status.draft}</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => startEditing(post)}
                      className="text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                      title={t.editPost}
                      disabled={isSaving}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                      title={t.delete}
                      disabled={isSaving}
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>
                    {new Date(post.created_at).toLocaleDateString(language, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  {post.updated_at !== post.created_at && (
                    <span className="text-xs text-gray-400">
                      {t.lastUpdated}: {new Date(post.updated_at).toLocaleDateString(language)}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
