import { supabase } from '../../core/supabaseClient';

export type ProductVariant = {
  id: number;
  product_id: number;
  color?: string | null;
  price: number;
  stock?: number | null;
  image_url?: string | null;
  is_deleted?: boolean;
};

export async function getProductVariants(product_id?: number) {
  let query = supabase.from('product_variants').select('*').eq('is_deleted', false);
  if (product_id) query = query.eq('product_id', product_id);
  const { data, error } = await query;
  if (error) throw error;
  return data as ProductVariant[];
}

export async function getProductVariant(id: number) {
  const { data, error } = await supabase.from('product_variants').select('*').eq('id', id).single();
  if (error) throw error;
  return data as ProductVariant;
}

export async function createProductVariant(variant: Omit<ProductVariant, 'id'>) {
  const { data, error } = await supabase.from('product_variants').insert([variant]).select().single();
  if (error) throw error;
  return data as ProductVariant;
}

export async function updateProductVariant(id: number, updates: Partial<ProductVariant>) {
  const { data, error } = await supabase.from('product_variants').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as ProductVariant;
}

export async function deleteProductVariant(id: number) {
  const { error } = await supabase.from('product_variants').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}
