import { supabase } from '../../core/supabaseClient';

export type Order = {
  id: number;
  profile_id: string;
  total_amount: number;
  status: 'Pendiente' | 'Pagado' | 'Enviado' | 'Entregado' | 'Cancelado';
  is_deleted?: boolean;
  items: OrderItem[];
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  variant_id?: number | null;
  quantity: number;
  price: number;
  is_deleted?: boolean;
};

export async function getOrders(profile_id?: string) {
  let query = supabase.from('orders').select('*').eq('is_deleted', false);
  if (profile_id) query = query.eq('profile_id', profile_id);
  const { data, error } = await query;
  if (error) throw error;
  return data as Order[];
}

export async function getOrder(id: number) {
  const { data, error } = await supabase.from('orders').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Order;
}

export async function createOrder(order: Omit<Order, 'id'>) {
  const { data, error } = await supabase.from('orders').insert([order]).select().single();
  if (error) throw error;
  return data as Order;
}

export async function updateOrder(id: number, updates: Partial<Order>) {
  const { data, error } = await supabase.from('orders').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Order;
}

export async function deleteOrder(id: number) {
  const { error } = await supabase.from('orders').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}

// CRUD para order_items
export async function getOrderItems(order_id: number) {
  const { data, error } = await supabase.from('order_items').select('*').eq('order_id', order_id).eq('is_deleted', false);
  if (error) throw error;
  return data as OrderItem[];
}

export async function addOrderItem(item: Omit<OrderItem, 'id'>) {
  const { data, error } = await supabase.from('order_items').insert([item]).select().single();
  if (error) throw error;
  return data as OrderItem;
}

export async function updateOrderItem(id: number, updates: Partial<OrderItem>) {
  const { data, error } = await supabase.from('order_items').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as OrderItem;
}

export async function deleteOrderItem(id: number) {
  const { error } = await supabase.from('order_items').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}
