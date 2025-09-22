import { supabase } from '../../core/supabaseClient';

export type Product = {
  id: number;
  name: string;
  description?: string | null;
  material?: string | null;
  base_price?: number | null;
  base_stock?: number | null;
  image_url?: string | null;
  has_variants?: boolean;
  is_deleted?: boolean;
};

export async function getProducts() {
  const { data, error } = await supabase.from('products').select('*').eq('is_deleted', false);
  if (error) throw error;
  return data as Product[];
}

export async function getProduct(id: number) {
  const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Product;
}

export async function createProduct(product: Omit<Product, 'id'>) {
  const { data, error } = await supabase.from('products').insert([product]).select().single();
  if (error) throw error;
  return data as Product;
}

export async function updateProduct(id: number, updates: Partial<Product>) {
  const { data, error } = await supabase.from('products').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Product;
}

export async function deleteProduct(id: number) {
  const { error } = await supabase.from('products').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}
