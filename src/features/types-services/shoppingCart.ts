import { supabase } from '../../core/supabaseClient';

export type ShoppingCartItem = {
  profile_id: string;
  product_id: number;
  variant_id?: number | null;
  quantity: number;
  is_deleted?: boolean;
};

export async function getCart(profile_id: string) {
  const { data, error } = await supabase
    .from('shopping_cart')
    .select('*')
    .eq('profile_id', profile_id)
    .eq('is_deleted', false);
  if (error) throw error;
  return data as ShoppingCartItem[];
}

export async function addToCart(item: ShoppingCartItem) {
  const { data, error } = await supabase
    .from('shopping_cart')
    .upsert([item])
    .select()
    .single();
  if (error) throw error;
  return data as ShoppingCartItem;
}

export async function updateCartItem(
  profile_id: string,
  product_id: number,
  variant_id: number | null,
  updates: Partial<ShoppingCartItem>
) {
  const { data, error } = await supabase
    .from('shopping_cart')
    .update(updates)
    .eq('profile_id', profile_id)
    .eq('product_id', product_id)
    .eq('variant_id', variant_id)
    .select()
    .single();
  if (error) throw error;
  return data as ShoppingCartItem;
}

export async function removeCartItem(
  profile_id: string,
  product_id: number,
  variant_id: number | null
) {
  const { error } = await supabase
    .from('shopping_cart')
    .update({ is_deleted: true })
    .eq('profile_id', profile_id)
    .eq('product_id', product_id)
    .eq('variant_id', variant_id);
  if (error) throw error;
  return true;
}
