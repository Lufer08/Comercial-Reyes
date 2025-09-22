import React, { useState, useRef, useEffect } from "react";
import { HiOutlineShoppingCart, HiOutlineSearch, HiMenu, HiOutlineLogout, HiOutlineCog, HiOutlineChevronDown, HiOutlineUser } from "react-icons/hi";
import { Link } from "react-router-dom";
import { useSupabaseAuth } from "../../core/useSupabaseAuth";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [authDropdownOpen, setAuthDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLUListElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const profileDropdownRef = useRef<HTMLDivElement | null>(null);
  const authDesktopRef = useRef<HTMLDivElement | null>(null);
  const authMobileRef = useRef<HTMLDivElement | null>(null);
  const authDropdownRef = useRef<HTMLDivElement | null>(null);
  const { session, profile, initializing, isAdmin, signOut } = useSupabaseAuth();

  // Función para truncar texto
  const truncateText = (text: string, maxLength: number = 15) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  // Función para manejar el logout con recarga de página
  const handleLogout = async () => {
    try {
      await signOut();
      // Recargar la página después del logout
      window.location.reload();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      // En caso de error, aún recargar la página
      window.location.reload();
    }
  };

  // Obtener iniciales del usuario para el avatar
  const getUserInitials = () => {
    const name = profile?.full_name || profile?.email || 'Usuario';
    return name.substring(0, 2).toUpperCase();
  };

  // Función para renderizar el avatar del usuario
  const renderUserAvatar = (size: 'small' | 'medium' | 'large' = 'small') => {
    const sizeClasses = {
      small: 'w-8 h-8',
      medium: 'w-10 h-10',
      large: 'w-12 h-12'
    };

    if (profile?.image_url) {
      return (
        <img
          src={profile.image_url}
          alt="Avatar"
          className={`${sizeClasses[size]} rounded-full object-cover border-2 border-white border-opacity-30`}
        />
      );
    }

    return (
      <div className={`${sizeClasses[size]} bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white font-semibold text-sm border border-white border-opacity-30`}>
        {getUserInitials()}
      </div>
    );
  };

  // Función para renderizar el avatar genérico para usuarios no autenticados
  const renderGuestAvatar = (size: 'small' | 'medium' | 'large' = 'small') => {
    const sizeClasses = {
      small: 'w-8 h-8',
      medium: 'w-10 h-10',
      large: 'w-12 h-12'
    };

    return (
      <div className={`${sizeClasses[size]} bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white border border-white border-opacity-30 hover:bg-opacity-30 transition-all duration-200`}>
        <HiOutlineUser className="w-4 h-4" />
      </div>
    );
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // Cerrar menú móvil
      if (
        menuOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }

      // Cerrar dropdown del perfil
      if (
        profileDropdownOpen &&
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target as Node) &&
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }

      // Cerrar dropdown de autenticación
      if (
        authDropdownOpen &&
        authDropdownRef.current &&
        !authDropdownRef.current.contains(event.target as Node) &&
        authDesktopRef.current &&
        !authDesktopRef.current.contains(event.target as Node) &&
        authMobileRef.current &&
        !authMobileRef.current.contains(event.target as Node)
      ) {
        setAuthDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen, profileDropdownOpen, authDropdownOpen]);
  return (
    <header className="w-full bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 shadow-2xl mb-8 border-b border-blue-500 border-opacity-20">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4 relative">
        {/* Fila principal: nombre + menú + buscador + iconos */}
        <div className="flex items-center w-full gap-4 md:gap-6 flex-wrap justify-between">
          <Link to="/" className="text-2xl md:text-3xl font-bold text-white tracking-wide drop-shadow-lg whitespace-nowrap hover:text-blue-100 transition-colors duration-200" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>
            Comercial Reyes
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            {/* Menú normal en desktop */}
            <ul className="hidden md:flex flex-row gap-8 list-none">
              <li>
                <Link to="/" className="text-white text-lg font-medium hover:text-blue-100 transition-colors duration-200 relative group">
                  Inicio
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-200 transition-all duration-200 group-hover:w-full"></span>
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white text-lg font-medium hover:text-blue-100 transition-colors duration-200 relative group">
                  Productos
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-200 transition-all duration-200 group-hover:w-full"></span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white text-lg font-medium hover:text-blue-100 transition-colors duration-200 relative group">
                  Nosotros
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-200 transition-all duration-200 group-hover:w-full"></span>
                </Link>
              </li>
            </ul>
            {/* Hamburguesa solo en móvil, al lado izquierdo del buscador */}
            <button
              ref={menuRef}
              className="md:hidden text-white mr-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
            >
              <HiMenu className="w-8 h-8" />
            </button>
            <form className="flex items-center bg-white bg-opacity-90 px-3 py-2 shadow-lg rounded-full border border-white border-opacity-20 backdrop-blur-sm">
              <input type="text" placeholder="Buscar productos..." className="bg-transparent outline-none px-2 text-blue-900 placeholder-blue-500 w-24 md:w-40 rounded-full border-none focus:ring-0 text-sm" />
              <button type="submit" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">
                <HiOutlineSearch className="w-5 h-5" />
              </button>
            </form>
            <button className="text-white hover:text-blue-100 transition-colors duration-200 p-2 rounded-full hover:bg-white hover:bg-opacity-10">
              <HiOutlineShoppingCart className="w-6 h-6" />
            </button>

            {/* Sección del perfil de usuario */}
            {initializing ? (
              <div className="text-white text-sm ml-4">Cargando...</div>
            ) : session ? (
              <div className="relative ml-4">
                {/* Botón del perfil - Desktop */}
                <div
                  ref={profileRef}
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="hidden md:flex items-center gap-2 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg px-3 py-2 transition-all duration-200"
                >
                  {/* Avatar del usuario */}
                  {renderUserAvatar('small')}

                  {/* Información del usuario */}
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-medium">
                      {truncateText(profile?.full_name || profile?.email || 'Usuario')}
                    </span>
                    {isAdmin && (
                      <span className="text-yellow-300 text-xs">(Admin)</span>
                    )}
                  </div>

                  {/* Ícono de dropdown */}
                  <HiOutlineChevronDown
                    className={`w-4 h-4 text-white transition-transform duration-200 ${
                      profileDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                {/* Botón del perfil - Mobile (solo avatar) */}
                <div
                  ref={profileRef}
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="md:hidden w-8 h-8 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-full flex items-center justify-center transition-all duration-200"
                >
                  {renderUserAvatar('small')}
                </div>

                {/* Dropdown del perfil */}
                {profileDropdownOpen && (
                  <div
                    ref={profileDropdownRef}
                    className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden"
                  >
                    {/* Información del usuario en el dropdown */}
                    <div className="px-4 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                      <div className="flex items-center gap-3">
                        {renderUserAvatar('medium')}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {profile?.full_name || 'Usuario'}
                          </p>
                          <p className="text-xs text-gray-600 truncate">
                            {profile?.email}
                          </p>
                          {isAdmin && (
                            <span className="inline-block mt-1 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full font-medium">
                              Administrador
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Opciones del menú */}
                    <div className="py-2">
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200"
                      >
                        <HiOutlineCog className="w-5 h-5" />
                        Editar perfil
                      </Link>

                      <button
                        onClick={() => {
                          handleLogout();
                          setProfileDropdownOpen(false);
                        }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-200"
                      >
                        <HiOutlineLogout className="w-5 h-5" />
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative ml-4">
                {/* Botón del perfil invitado - Desktop */}
                <div
                  ref={authDesktopRef}
                  onClick={() => setAuthDropdownOpen(!authDropdownOpen)}
                  className="hidden md:flex items-center gap-2 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-lg px-3 py-2 transition-all duration-200"
                >
                  {renderGuestAvatar('small')}
                  <span className="text-white text-sm font-medium">Cuenta</span>
                  <HiOutlineChevronDown
                    className={`w-4 h-4 text-white transition-transform duration-200 ${
                      authDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                {/* Botón del perfil invitado - Mobile */}
                <div
                  ref={authMobileRef}
                  onClick={() => setAuthDropdownOpen(!authDropdownOpen)}
                  className="md:hidden w-8 h-8 cursor-pointer hover:bg-white hover:bg-opacity-10 rounded-full flex items-center justify-center transition-all duration-200"
                >
                  {renderGuestAvatar('small')}
                </div>

                {/* Dropdown de autenticación */}
                {authDropdownOpen && (
                  <div
                    ref={authDropdownRef}
                    className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden"
                  >
                    <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col justify-center min-h-[200px]">
                      <div className="text-center">
                        <div className="flex justify-center mb-1">
                          {renderGuestAvatar('large')}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Bienvenido</h3>
                        <p className="text-sm text-gray-600 mb-4">Inicia sesión para acceder a tu cuenta</p>
                      </div>
                      <div className="space-y-3">
                        <Link
                          to="/authentication/login"
                          onClick={() => setAuthDropdownOpen(false)}
                          className="flex items-center justify-center gap-2 w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium shadow-md"
                        >
                          <HiOutlineUser className="w-4 h-4" />
                          Iniciar Sesión
                        </Link>
                        <Link
                          to="/authentication/signup"
                          onClick={() => setAuthDropdownOpen(false)}
                          className="flex items-center justify-center gap-2 w-full bg-sky-400 text-white py-3 px-4 rounded-lg hover:bg-sky-500 transition-colors duration-200 font-medium shadow-md"
                        >
                          Registrarse
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        {/* Menú hamburguesa en móvil */}
        {menuOpen && (
          <ul
            ref={dropdownRef}
            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 bg-white rounded-xl shadow-2xl flex flex-col gap-2 py-6 px-6 z-50 list-none md:hidden border border-blue-200"
          >
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)} className="inline-block w-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-900 text-base font-semibold hover:from-blue-200 hover:to-blue-300 transition-all duration-200 rounded-lg py-3 shadow-md text-center border border-blue-300">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/products" onClick={() => setMenuOpen(false)} className="inline-block w-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-900 text-base font-semibold hover:from-blue-200 hover:to-blue-300 transition-all duration-200 rounded-lg py-3 shadow-md text-center border border-blue-300">
                Productos
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="inline-block w-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-900 text-base font-semibold hover:from-blue-200 hover:to-blue-300 transition-all duration-200 rounded-lg py-3 shadow-md text-center border border-blue-300">
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="inline-block w-full bg-blue-100 text-blue-900 text-base font-semibold hover:bg-blue-200 hover:text-blue-700 transition-colors rounded-lg py-2 shadow-md drop-shadow text-center">Mi Perfil</Link>
            </li>
            {initializing ? (
              <li>
                <div className="inline-block w-full bg-gray-100 text-gray-600 text-base font-semibold rounded-lg py-2 shadow-md drop-shadow text-center">Cargando...</div>
              </li>
            ) : session ? (
              <>
                {/* Información del usuario en móvil */}
                <li className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex items-center gap-3 px-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3">
                    {renderUserAvatar('medium')}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {profile?.full_name || 'Usuario'}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {profile?.email}
                      </p>
                      {isAdmin && (
                        <span className="inline-block mt-1 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full font-medium">
                          Admin
                        </span>
                      )}
                    </div>
                  </div>
                </li>

                {/* Opciones del perfil en móvil */}
                <li>
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="inline-block w-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-900 text-base font-semibold hover:from-blue-200 hover:to-blue-300 transition-all duration-200 rounded-lg py-3 shadow-md text-center border border-blue-300"
                  >
                    <HiOutlineCog className="w-4 h-4 inline mr-2" />
                    Editar perfil
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="inline-block w-full bg-gradient-to-r from-red-100 to-red-200 text-red-900 text-base font-semibold hover:from-red-200 hover:to-red-300 transition-all duration-200 rounded-lg py-3 shadow-md text-center border border-red-300"
                  >
                    <HiOutlineLogout className="w-4 h-4 inline mr-2" />
                    Cerrar Sesión
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="border-t border-gray-200 pt-4 mt-4">
                  <div className="text-center mb-1 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-2 flex flex-col justify-center min-h-[150px]">
                    <div className="flex justify-center mb-1">
                      {renderGuestAvatar('large')}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Bienvenido</h3>
                    <p className="text-sm text-gray-600 mb-3">Inicia sesión para acceder a tu cuenta</p>
                  </div>
                </li>
                <li>
                  <Link to="/authentication/login" onClick={() => setMenuOpen(false)} className="inline-block w-full bg-blue-500 text-white text-base font-semibold hover:bg-blue-600 transition-colors duration-200 rounded-lg py-3 shadow-md text-center">
                    <HiOutlineUser className="w-4 h-4 inline mr-2" />
                    Iniciar Sesión
                  </Link>
                </li>
                <li>
                  <Link to="/authentication/signup" onClick={() => setMenuOpen(false)} className="inline-block w-full bg-sky-400 text-white text-base font-semibold hover:bg-sky-500 transition-colors duration-200 rounded-lg py-3 shadow-md text-center">
                    Registrarse
                  </Link>
                </li>
              </>
            )}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;
