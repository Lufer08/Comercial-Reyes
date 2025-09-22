import { supabase } from '../../core/supabaseClient';

export type Review = {
  id: number;
  product_id: number;
  profile_id: string;
  rating: number;
  comment?: string | null;
  is_deleted?: boolean;
  created_at?: string;
};

export async function getReviews(product_id?: number) {
  let query = supabase.from('reviews').select('*').eq('is_deleted', false);
  if (product_id) query = query.eq('product_id', product_id);
  const { data, error } = await query;
  if (error) throw error;
  return data as Review[];
}

export async function getReview(id: number) {
  const { data, error } = await supabase.from('reviews').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Review;
}

export async function createReview(review: Omit<Review, 'id'>) {
  const { data, error } = await supabase.from('reviews').insert([review]).select().single();
  if (error) throw error;
  return data as Review;
}

export async function updateReview(id: number, updates: Partial<Review>) {
  const { data, error } = await supabase.from('reviews').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Review;
}

export async function deleteReview(id: number) {
  const { error } = await supabase.from('reviews').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}
