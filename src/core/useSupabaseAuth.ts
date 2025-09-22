import { useSyncExternalStore } from 'react';
import { supabase } from './supabaseClient';
import type { Session } from '@supabase/supabase-js';
import { getProfile } from '../features/types-services/profiles';
import type { Profile } from '../features/types-services/profiles';

// Tipo para el perfil de usuario extendido con roles
interface UserProfile extends Profile {
  roles: string[];
}

// Estado global de autenticación
interface AuthState {
  session: Session | null;
  profile: UserProfile | null;
  initializing: boolean;
}

// Store global para manejar el estado de autenticación
class AuthStore {
  private state: AuthState = {
    session: null,
    profile: null,
    initializing: true
  };

  private listeners = new Set<() => void>();
  private initialized = false;

  constructor() {
    this.initialize();
  }

  // Inicializar el store una sola vez
  private async initialize() {
    if (this.initialized) return;
    this.initialized = true;

    console.log("🔧 UseSupabaseAuth: Initializing singleton...");

    // Obtener sesión inicial
    const { data: { session } } = await supabase.auth.getSession();
    console.log("🔐 UseSupabaseAuth: Initial session loaded", !!session);

    this.updateState({ session });

    // Cargar perfil si hay sesión
    if (session?.user) {
      await this.loadUserProfile(session.user.id, session.user.email || '');
    }

    this.updateState({ initializing: false });

    // Escuchar cambios de autenticación
    supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("🔄 Auth state change:", event, !!session);

      await this.handleAuthChange(session);
    });
  }

  // Manejar cambios de autenticación
  private async handleAuthChange(session: Session | null) {
    // Actualizar sesión solo si cambió
    const sessionChanged = this.state.session?.user?.id !== session?.user?.id ||
                          this.state.session?.access_token !== session?.access_token;

    if (sessionChanged) {
      console.log("📝 Session updated");
      this.updateState({ session });

      if (session?.user && this.state.profile?.id !== session.user.id) {
        // Cargar perfil para nuevo usuario
        await this.loadUserProfile(session.user.id, session.user.email || '');
      } else if (!session) {
        // Limpiar perfil sin sesión
        console.log("🧹 Clearing profile - no session");
        this.updateState({ profile: null });
      }
    }
  }

  // Cargar perfil del usuario con roles
  private async loadUserProfile(userId: string, userEmail: string) {
    // Evitar cargar si ya está cargado
    if (this.state.profile?.id === userId) {
      console.log("📋 Profile already loaded for user:", userId);
      return;
    }

    try {
      console.log("📋 Fetching profile for user:", userId);

      // Primero intentar obtener el perfil usando la función existente
      let profileData: Profile | null = null;
      try {
        profileData = await getProfile(userId);
      } catch {
        console.log("Profile not found, user might not be fully registered yet");
      }

      if (profileData) {
        // Obtener roles del usuario
        const { data: rolesData, error: rolesError } = await supabase
          .from("user_roles")
          .select(`
            roles!inner (
              name
            )
          `)
          .eq("user_id", userId);

        if (rolesError) {
          console.warn("Error fetching roles:", rolesError);
        }

        // Extraer nombres de roles de manera segura
        const roles: string[] = [];
        if (rolesData && Array.isArray(rolesData)) {
          for (const item of rolesData) {
            if (item.roles && typeof item.roles === 'object' && 'name' in item.roles) {
              roles.push(String(item.roles.name));
            }
          }
        }

        // Si no hay roles, asignar 'customer' por defecto
        if (roles.length === 0) {
          roles.push('customer');
        }

        const profile: UserProfile = {
          ...profileData,
          email: profileData.email || userEmail,
          roles: roles,
        };

        console.log("✅ Profile loaded - roles:", roles.join(", "));
        this.updateState({ profile });
      } else {
        // Si no hay perfil, crear uno básico para la sesión actual
        console.log("📋 Creating basic profile for session");
        const basicProfile: UserProfile = {
          id: userId,
          full_name: '',
          phone: '',
          email: userEmail,
          image_url: null,
          is_deleted: false,
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          roles: ['customer'] // Rol por defecto
        };
        this.updateState({ profile: basicProfile });
      }
    } catch (error) {
      console.error("❌ Error fetching user profile:", error);
      this.updateState({ profile: null });
    }
  }

  // Actualizar estado y notificar listeners
  private updateState(updates: Partial<AuthState>) {
    this.state = { ...this.state, ...updates };
    this.listeners.forEach(listener => listener());
  }

  // Métodos públicos
  getState() {
    return this.state;
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

// Instancia única del store
const authStore = new AuthStore();

// Hook principal para usar autenticación
export function useSupabaseAuth() {
  // Sincronizar con el store externo
  const state = useSyncExternalStore(
    (listener) => authStore.subscribe(listener),
    () => authStore.getState()
  );

  // Derivar propiedades de roles basados en Tablas-dbSupaBase.sql
  const isAdmin = state.profile?.roles.includes('admin') ?? false;
  const isCustomer = state.profile?.roles.includes('customer') ?? false;

  return {
    session: state.session,
    profile: state.profile,
    initializing: state.initializing,
    isAdmin,
    isCustomer,
    // Métodos de utilidad
    signOut: () => supabase.auth.signOut(),
    refreshProfile: () => {
      if (state.session?.user) {
        authStore['loadUserProfile'](state.session.user.id, state.session.user.email || '');
      }
    }
  };
}