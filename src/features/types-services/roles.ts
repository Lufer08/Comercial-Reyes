import { supabase } from '../../core/supabaseClient';

export type Role = {
  id: string;
  name: string;
  description?: string | null;
};

export type UserRole = {
  user_id: string;
  role_id: string;
};

export async function getRoles() {
  const { data, error } = await supabase.from('roles').select('*');
  if (error) throw error;
  return data as Role[];
}

export async function getRole(id: string) {
  const { data, error } = await supabase.from('roles').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Role;
}

export async function createRole(role: Omit<Role, 'id'>) {
  const { data, error } = await supabase.from('roles').insert([role]).select().single();
  if (error) throw error;
  return data as Role;
}

export async function updateRole(id: string, updates: Partial<Role>) {
  const { data, error } = await supabase.from('roles').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Role;
}

export async function deleteRole(id: string) {
  const { error } = await supabase.from('roles').delete().eq('id', id);
  if (error) throw error;
  return true;
}

// CRUD para user_roles
export async function getUserRoles(user_id: string) {
  const { data, error } = await supabase.from('user_roles').select('*').eq('user_id', user_id);
  if (error) throw error;
  return data as UserRole[];
}

export async function addUserRole(userRole: UserRole) {
  const { data, error } = await supabase.from('user_roles').insert([userRole]).select().single();
  if (error) throw error;
  return data as UserRole;
}

export async function removeUserRole(user_id: string, role_id: string) {
  const { error } = await supabase.from('user_roles').delete().eq('user_id', user_id).eq('role_id', role_id);
  if (error) throw error;
  return true;
}
