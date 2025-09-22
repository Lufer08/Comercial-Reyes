import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../core/supabaseClient';
import { getProfile, updateProfile, createProfile } from '../types-services/profiles';
import type { Profile } from '../types-services/profiles';
import { useSupabaseAuth } from '../../core/useSupabaseAuth';
import Header from '../../shared/components/Header';
import Footer from '../../shared/components/Footer';
import { HiUser, HiPhone, HiMail, HiCamera, HiPencilAlt, HiCheck, HiX, HiKey, HiShieldCheck } from 'react-icons/hi';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { session, initializing, isAdmin } = useSupabaseAuth();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    image_url: ''
  });

  // Password change state
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: ''
  });

  const loadProfile = useCallback(async () => {
    if (!session?.user) return;

    try {
      setLoading(true);
      setError(null);

      const userProfile = await getProfile(session.user.id);
      setProfile(userProfile);

      // Initialize form data
      setFormData({
        full_name: userProfile.full_name || '',
        phone: userProfile.phone || '',
        email: userProfile.email || session.user.email || '',
        image_url: userProfile.image_url || ''
      });
    } catch (err) {
      console.error('Error loading profile:', err);

      // If profile doesn't exist, create it automatically
      try {
        console.log('Profile not found, creating new profile...');

        const newProfile = await createProfile({
          id: session.user.id,
          full_name: '', // Empty string as per schema (TEXT NOT NULL)
          phone: '', // Empty string as per schema (TEXT NOT NULL)
          image_url: null, // Optional field
          email: session.user.email || null, // Optional field, use user's email if available
          is_deleted: false // Required field with default value
        });

        setProfile(newProfile);
        setSuccess('Perfil creado exitosamente');

        // Initialize form data with the new profile
        setFormData({
          full_name: newProfile.full_name || '',
          phone: newProfile.phone || '',
          email: newProfile.email || session.user.email || '',
          image_url: newProfile.image_url || ''
        });

      } catch (createErr) {
        console.error('Error creating profile:', createErr);
        setError('Error al crear el perfil');

        // Fallback: initialize with empty data
        setFormData({
          full_name: '',
          phone: '',
          email: session?.user?.email || '',
          image_url: ''
        });
      }
    } finally {
      setLoading(false);
    }
  }, [session]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!initializing && !session) {
      navigate('/authentication/login');
      return;
    }
  }, [session, initializing, navigate]);

  // Load profile when session is available
  useEffect(() => {
    if (session?.user) {
      loadProfile();
    }
  }, [session, loadProfile]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    if (!session?.user) return;

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const updates = {
        full_name: formData.full_name,
        phone: formData.phone,
        email: formData.email,
        image_url: formData.image_url || null,
        updated_at: new Date().toISOString()
      };

      let updatedProfile: Profile;

      if (profile) {
        // Update existing profile
        updatedProfile = await updateProfile(session.user.id, updates);
      } else {
        // Create new profile
        updatedProfile = await createProfile({
          id: session.user.id,
          full_name: formData.full_name,
          phone: formData.phone,
          email: formData.email || null,
          image_url: formData.image_url || null,
          is_deleted: false
        });
      }

      setProfile(updatedProfile);
      setSuccess('Perfil actualizado exitosamente');
      setIsEditing(false);

    } catch (err) {
      console.error('Error saving profile:', err);
      setError('Error al guardar el perfil');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordUpdate = async () => {
    if (!passwordData.newPassword || passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const { error } = await supabase.auth.updateUser({
        password: passwordData.newPassword
      });

      if (error) throw error;

      setSuccess('Contraseña actualizada exitosamente');
      setPasswordData({
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordChange(false);

    } catch (err) {
      console.error('Error updating password:', err);
      setError('Error al actualizar la contraseña');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        email: profile.email || session?.user?.email || '',
        image_url: profile.image_url || ''
      });
    }
    setIsEditing(false);
    setError(null);
    setSuccess(null);
  };

  // Show loading while initializing auth
  if (initializing) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Show loading while loading profile
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>
              <div className="flex gap-2">
                {!isEditing && !showPasswordChange && (
                  <>
                    <button
                      onClick={() => setShowPasswordChange(true)}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <HiKey className="h-5 w-5" />
                      Cambiar Contraseña
                    </button>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <HiPencilAlt className="h-5 w-5" />
                      Editar
                    </button>
                  </>
                )}
              </div>
            </div>
            {isAdmin && (
              <div className="mt-4 flex items-center gap-2 text-yellow-600">
                <HiShieldCheck className="h-5 w-5" />
                <span className="text-sm font-medium">Cuenta de Administrador</span>
              </div>
            )}
          </div>

          {/* Success/Error Messages */}
          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <HiCheck className="h-5 w-5 text-green-400 mr-2" />
                <span className="text-green-800">{success}</span>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <HiX className="h-5 w-5 text-red-400 mr-2" />
                <span className="text-red-800">{error}</span>
              </div>
            </div>
          )}

          {/* Password Change Form */}
          {showPasswordChange && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Cambiar Contraseña</h2>
                <button
                  onClick={() => {
                    setShowPasswordChange(false);
                    setPasswordData({ newPassword: '', confirmPassword: '' });
                    setError(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <HiX className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nueva Contraseña
                  </label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ingresa tu nueva contraseña"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirmar Nueva Contraseña
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Confirma tu nueva contraseña"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handlePasswordUpdate}
                    disabled={saving}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Actualizando...
                      </>
                    ) : (
                      <>
                        <HiCheck className="h-5 w-5" />
                        Actualizar Contraseña
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordChange(false);
                      setPasswordData({ newPassword: '', confirmPassword: '' });
                    }}
                    className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Profile Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              {/* Profile Image */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Foto de perfil
                </label>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    {formData.image_url ? (
                      <img
                        src={formData.image_url}
                        alt="Profile"
                        className="w-20 h-20 rounded-full object-cover border-4 border-gray-200"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-200">
                        <HiUser className="h-10 w-10 text-gray-400" />
                      </div>
                    )}
                    {isEditing && (
                      <button
                        type="button"
                        className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
                      >
                        <HiCamera className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  {isEditing && (
                    <div className="flex-1">
                      <input
                        type="url"
                        value={formData.image_url}
                        onChange={(e) => handleInputChange('image_url', e.target.value)}
                        placeholder="URL de la imagen"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Full Name */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <HiUser className="inline h-4 w-4 mr-1" />
                  Nombre completo
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => handleInputChange('full_name', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ingresa tu nombre completo"
                  />
                ) : (
                  <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg">
                    {profile?.full_name || 'No especificado'}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <HiPhone className="inline h-4 w-4 mr-1" />
                  Teléfono
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ingresa tu número de teléfono"
                  />
                ) : (
                  <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg">
                    {profile?.phone || 'No especificado'}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <HiMail className="inline h-4 w-4 mr-1" />
                  Correo electrónico
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ingresa tu correo electrónico"
                  />
                ) : (
                  <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg">
                    {profile?.email || session?.user?.email || 'No especificado'}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              {isEditing && (
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Guardando...
                      </>
                    ) : (
                      <>
                        <HiCheck className="h-5 w-5" />
                        Guardar cambios
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <HiX className="h-5 w-5" />
                    Cancelar
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Profile Info */}
          {profile && (
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Información adicional</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">ID de usuario:</span>
                  <p className="text-gray-600 mt-1 font-mono text-xs">{profile.id}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Fecha de creación:</span>
                  <p className="text-gray-600 mt-1">
                    {new Date(profile.created_at).toLocaleDateString('es-ES')}
                  </p>
                </div>
                {profile.updated_at && (
                  <>
                    <div className="col-span-2">
                      <span className="font-medium text-gray-700">Última actualización:</span>
                      <p className="text-gray-600 mt-1">
                        {new Date(profile.updated_at).toLocaleDateString('es-ES')} a las{' '}
                        {new Date(profile.updated_at).toLocaleTimeString('es-ES')}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
