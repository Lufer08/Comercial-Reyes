import { supabase } from '../../core/supabaseClient';

export type Shipping = {
  id: number;
  order_id: number;
  status: 'Preparando' | 'En transito' | 'Entregado';
  delivered_at?: string | null;
  is_deleted?: boolean;
};

export async function getShipping(order_id?: number) {
  let query = supabase.from('shipping').select('*').eq('is_deleted', false);
  if (order_id) query = query.eq('order_id', order_id);
  const { data, error } = await query;
  if (error) throw error;
  return data as Shipping[];
}

export async function getShippingById(id: number) {
  const { data, error } = await supabase.from('shipping').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Shipping;
}

export async function createShipping(shipping: Omit<Shipping, 'id'>) {
  const { data, error } = await supabase.from('shipping').insert([shipping]).select().single();
  if (error) throw error;
  return data as Shipping;
}

export async function updateShipping(id: number, updates: Partial<Shipping>) {
  const { data, error } = await supabase.from('shipping').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Shipping;
}

export async function deleteShipping(id: number) {
  const { error } = await supabase.from('shipping').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}
