import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../core/supabaseClient";
import { useSupabaseAuth } from "../../core/useSupabaseAuth";
import { HiArrowLeft } from "react-icons/hi";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { session, initializing } = useSupabaseAuth();

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (!initializing && session) {
      navigate("/");
    }
  }, [session, initializing, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setError(null);
      // La redirección se maneja automáticamente por el useEffect
    }
  };

  const handleGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) {
        setError(error.message);
      }
    } catch {
      setError("Error al iniciar sesión con Google");
    }
  };

  if (initializing) {
    return (
      <div className="flex flex-1 w-full items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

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
          <h2 className="text-3xl font-bold mb-6 text-gray-800 tracking-wide text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Iniciar sesión</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-gray-700">Correo electrónico</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/70 backdrop-blur-sm transition-all duration-200"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/70 backdrop-blur-sm transition-all duration-200"
              required
            />
            <div className="mt-2 text-right">
              <a
                href="/forgot-password"
                className="text-sm text-blue-500 hover:text-blue-600 hover:underline transition-colors duration-200"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </div>
          {error && <div className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
        <div className="mt-6 text-center">
          <span className="block mb-2 text-gray-500 bg-white/50 rounded-full px-4 py-1 text-sm font-medium">O</span>
          <button
            onClick={handleGoogle}
            className="w-full bg-white/80 backdrop-blur-sm text-gray-700 py-3 rounded-lg font-semibold flex items-center justify-center gap-3 hover:bg-white/90 transition-all duration-200 shadow-md hover:shadow-lg border border-gray-200/50"
            type="button"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g><path d="M21.35 11.1H12V13.9H17.95C17.55 15.3 16.45 16.4 15.05 16.9V19.1H17.95C20.15 17.1 21.35 14.3 21.35 11.1Z" fill="#4285F4"/><path d="M12 21C14.43 21 16.47 20.2 17.95 19.1L15.05 16.9C14.23 17.3 13.2 17.5 12 17.5C9.65 17.5 7.7 15.9 7.05 13.8H4.05V16C5.53 18.2 8.53 21 12 21Z" fill="#34A853"/><path d="M7.05 13.8C6.85 13.4 6.75 13 6.75 12.5C6.75 12 6.85 11.6 7.05 11.2V9H4.05C3.38 10.2 3 11.5 3 12.5C3 13.5 3.38 14.8 4.05 16L7.05 13.8Z" fill="#FBBC05"/><path d="M12 7.5C13.2 7.5 14.23 7.7 15.05 8.1L17.95 5.9C16.47 4.8 14.43 4 12 4C8.53 4 5.53 6.8 4.05 9L7.05 11.2C7.7 9.1 9.65 7.5 12 7.5Z" fill="#EA4335"/></g></svg>
            <span className="text-gray-700">Ingresar con Google</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Login;