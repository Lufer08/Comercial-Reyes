import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../core/supabaseClient";
import { useSupabaseAuth } from "../../core/useSupabaseAuth";
import { HiArrowLeft } from "react-icons/hi";

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { session, initializing } = useSupabaseAuth();

  // Redirigir si no hay sesión (no debería estar aquí sin sesión)
  useEffect(() => {
    if (!initializing && !session) {
      navigate("/authentication/login");
    }
  }, [session, initializing, navigate]);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setSuccess("Contraseña actualizada correctamente. Ya puedes iniciar sesión.");
      // Redirigir después de un breve delay
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }
  };

  return (
    <div className="flex flex-1 w-full items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      <div className="w-full max-w-md mx-4">
        {/* Botón de volver atrás */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors duration-200 group"
          >
            <HiArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" />
            <span className="font-medium">Volver al inicio</span>
          </button>
        </div>

        {/* Contenedor del formulario */}
        <div className="bg-white/80 backdrop-blur-sm shadow-xl border border-white/20 rounded-2xl px-8 py-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 tracking-wide text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Restablecer contraseña</h2>
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium text-gray-700">Nueva contraseña</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/70 backdrop-blur-sm transition-all duration-200"
                required
              />
            </div>
            {error && <div className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>}
            {success && <div className="text-green-500 text-sm bg-green-50 border border-green-200 rounded-lg p-3">{success}</div>}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              disabled={loading}
            >
              {loading ? "Actualizando..." : "Actualizar contraseña"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;