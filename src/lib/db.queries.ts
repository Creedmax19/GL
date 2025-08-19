import { supabase, type DatabaseTable } from './supabase';
import type { TableRow } from './db.types';

export const db = {
  // Get all rows from a table
  async getAll<T extends DatabaseTable>(
    table: T,
    columns = '*',
    filters: Record<string, unknown> = {}
  ): Promise<TableRow<T>[]> {
    let query = supabase.from(table).select(columns);
    
    // Apply filters
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          query = query.in(key, value);
        } else {
          query = query.eq(key, value);
        }
      }
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error(`Error fetching ${table}:`, error);
      throw error;
    }
    
    return data as TableRow<T>[];
  },
  
  // Get a single row by ID
  async getById<T extends DatabaseTable>(
    table: T,
    id: string,
    columns = '*'
  ): Promise<TableRow<T> | null> {
    const { data, error } = await supabase
      .from(table)
      .select(columns)
      .eq('id', id)
      .single();
      
    if (error) {
      if (error.code === 'PGRST116') { // No rows found
        return null;
      }
      console.error(`Error fetching ${table} with id ${id}:`, error);
      throw error;
    }
    
    return data as TableRow<T>;
  },
  
  // Insert a new row
  async insert<T extends DatabaseTable>(
    table: T,
    row: Omit<TableRow<T>, 'id' | 'created_at' | 'updated_at'>
  ): Promise<TableRow<T>> {
    const { data, error } = await supabase
      .from(table)
      .insert(row)
      .select()
      .single();
      
    if (error) {
      console.error(`Error inserting into ${table}:`, error);
      throw error;
    }
    
    return data as TableRow<T>;
  },
  
  // Update a row by ID
  async update<T extends DatabaseTable>(
    table: T,
    id: string,
    updates: Partial<TableRow<T>>
  ): Promise<TableRow<T>> {
    const { data, error } = await supabase
      .from(table)
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
      
    if (error) {
      console.error(`Error updating ${table} with id ${id}:`, error);
      throw error;
    }
    
    return data as TableRow<T>;
  },
  
  // Delete a row by ID
  async delete<T extends DatabaseTable>(
    table: T,
    id: string
  ): Promise<boolean> {
    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id);
      
    if (error) {
      console.error(`Error deleting from ${table} with id ${id}:`, error);
      throw error;
    }
    
    return true;
  },
  
  // Custom query with filters and sorting
  async query<T extends DatabaseTable>(
    table: T,
    options: {
      select?: string;
      filters?: Record<string, unknown>;
      orderBy?: { column: string; ascending: boolean };
      limit?: number;
      range?: { from: number; to: number };
    } = {}
  ): Promise<{ data: TableRow<T>[]; count: number | null }> {
    let query = supabase.from(table).select(options.select || '*', {
      count: 'estimated',
      head: false,
    });
    
    // Apply filters
    if (options.filters) {
      for (const [key, value] of Object.entries(options.filters)) {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            query = query.in(key, value);
          } else {
            query = query.eq(key, value);
          }
        }
      }
    }
    
    // Apply ordering
    if (options.orderBy) {
      query = query.order(options.orderBy.column, {
        ascending: options.orderBy.ascending,
      });
    }
    
    // Apply range/pagination
    if (options.range) {
      query = query.range(options.range.from, options.range.to);
    }
    
    // Apply limit
    if (options.limit) {
      query = query.limit(options.limit);
    }
    
    const { data, error, count } = await query;
    
    if (error) {
      console.error(`Error querying ${table}:`, error);
      throw error;
    }
    
    return { data: data as TableRow<T>[], count };
  },
};
