import { supabase } from '../../core/supabaseClient';

export type Profile = {
  id: string;
  full_name: string;
  phone: string;
  image_url?: string | null;
  email?: string | null;
  is_deleted?: boolean;
  updated_at?: string;
  created_at: string;
};

export async function getProfiles() {
  const { data, error } = await supabase.from('profiles').select('*').eq('is_deleted', false);
  if (error) throw error;
  return data as Profile[];
}

export async function getProfile(id: string) {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Profile;
}

export async function createProfile(profile: Omit<Profile, 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase.from('profiles').insert([profile]).select().single();
  if (error) throw error;
  return data as Profile;
}

export async function updateProfile(id: string, updates: Partial<Profile>) {
  const { data, error } = await supabase.from('profiles').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Profile;
}

export async function deleteProfile(id: string) {
  const { error } = await supabase.from('profiles').update({ is_deleted: true }).eq('id', id);
  if (error) throw error;
  return true;
}
