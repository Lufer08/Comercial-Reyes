import React from 'react';
import Header from '../../shared/components/Header';
import Footer from '../../shared/components/Footer';
import { HiLocationMarker, HiPhone, HiMail, HiClock, HiUsers, HiTrendingUp, HiHeart } from 'react-icons/hi';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white py-20">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Sobre Nosotros
            </h1>
            <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto leading-relaxed">
              [TEXTO PRINCIPAL] - Aquí va la descripción principal de la empresa, 
              su misión y lo que la hace especial en el mercado.
            </p>
          </div>
          {/* Placeholder para imagen de fondo hero */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-100 to-blue-200">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <span className="text-white text-6xl">🏢</span>
                </div>
                <span className="text-blue-700 text-3xl font-bold block">Comercial Reyes</span>
                <span className="text-blue-600 text-lg">Imagen de Nuestra Tienda</span>
              </div>
            </div>
          </div>
        </section>

        {/* Historia Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">Nuestra Historia</h2>
                <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                  <p>
                    [HISTORIA PÁRRAFO 1] - Aquí va la historia de cómo comenzó Comercial Reyes, 
                    los fundadores, el año de inicio, y los primeros pasos.
                  </p>
                  <p>
                    [HISTORIA PÁRRAFO 2] - Evolución de la empresa, hitos importantes, 
                    expansión y crecimiento a lo largo de los años.
                  </p>
                  <p>
                    [HISTORIA PÁRRAFO 3] - Estado actual, logros recientes y 
                    visión hacia el futuro de la empresa.
                  </p>
                </div>
              </div>
              <div className="bg-gray-200 rounded-xl overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center h-96 border-2 border-amber-300">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-amber-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <span className="text-white text-4xl">📜</span>
                    </div>
                    <span className="text-amber-700 text-2xl font-bold block">Nuestra Historia</span>
                    <span className="text-amber-600 text-lg">Foto Histórica</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Misión, Visión y Valores */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Nuestros Principios
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Misión */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <HiTrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Misión</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  [MISIÓN] - Descripción de lo que hace la empresa día a día, 
                  su propósito principal y compromiso con los clientes.
                </p>
              </div>

              {/* Visión */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <HiHeart className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Visión</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  [VISIÓN] - Hacia dónde se dirige la empresa en el futuro, 
                  sus aspiraciones y metas a largo plazo.
                </p>
              </div>

              {/* Valores */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <HiUsers className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Valores</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  [VALORES] - Los principios fundamentales que guían las 
                  decisiones y comportamiento de la empresa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipo Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Nuestro Equipo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Miembro del equipo 1 */}
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-white text-4xl font-bold">C</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Carlos Reyes</h3>
                <p className="text-blue-600 font-medium mb-3">Fundador & CEO</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Con más de 15 años de experiencia en el sector de productos para el hogar, 
                  Carlos fundó Comercial Reyes con la visión de ofrecer calidad y servicio excepcional.
                </p>
              </div>

              {/* Miembro del equipo 2 */}
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-white text-4xl font-bold">M</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">María González</h3>
                <p className="text-blue-600 font-medium mb-3">Gerente de Ventas</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Experta en atención al cliente con 10 años en el sector retail. 
                  Se asegura de que cada cliente encuentre exactamente lo que necesita.
                </p>
              </div>

              {/* Miembro del equipo 3 */}
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-white text-4xl font-bold">J</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">José Martínez</h3>
                <p className="text-blue-600 font-medium mb-3">Especialista en Productos</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Conocedor experto de todos nuestros productos. Ayuda a los clientes 
                  a elegir los mejores utensilios y electrodomésticos para sus necesidades.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Información de Contacto y Ubicación */}
        <section className="py-16 bg-gradient-to-br from-gray-100 to-blue-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Visítanos
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Información de contacto */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Información de Contacto</h3>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <HiLocationMarker className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Dirección</h4>
                    <p className="text-gray-600">
                      [DIRECCIÓN COMPLETA]<br />
                      [CIUDAD, ESTADO, CÓDIGO POSTAL]
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <HiPhone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Teléfono</h4>
                    <p className="text-gray-600">[NÚMERO DE TELÉFONO]</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <HiMail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                    <p className="text-gray-600">[EMAIL DE CONTACTO]</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <HiClock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Horarios de Atención</h4>
                    <div className="text-gray-600 space-y-1">
                      <p>Lunes - Viernes: [HORARIO]</p>
                      <p>Sábados: [HORARIO]</p>
                      <p>Domingos: [CERRADO/HORARIO]</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mapa placeholder */}
              <div className="bg-gray-200 rounded-xl overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center h-96 border-2 border-green-300">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <HiLocationMarker className="w-12 h-12 text-white" />
                    </div>
                    <span className="text-green-700 text-2xl font-bold block">Nuestra Ubicación</span>
                    <span className="text-green-600 text-lg">Mapa Interactivo</span>
                    <p className="text-green-500 text-sm mt-2">Encuéntranos fácilmente</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certificaciones o Logros */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Certificaciones y Reconocimientos
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Certificación 1 */}
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mx-auto mb-4 flex items-center justify-center border-2 border-blue-300 shadow-lg">
                  <span className="text-blue-600 text-2xl">🏆</span>
                </div>
                <p className="text-gray-600 text-sm font-medium">ISO 9001</p>
              </div>

              {/* Certificación 2 */}
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-lg mx-auto mb-4 flex items-center justify-center border-2 border-green-300 shadow-lg">
                  <span className="text-green-600 text-2xl">🌱</span>
                </div>
                <p className="text-gray-600 text-sm font-medium">Eco-Friendly</p>
              </div>

              {/* Certificación 3 */}
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg mx-auto mb-4 flex items-center justify-center border-2 border-purple-300 shadow-lg">
                  <span className="text-purple-600 text-2xl">⭐</span>
                </div>
                <p className="text-gray-600 text-sm font-medium">5 Estrellas</p>
              </div>

              {/* Certificación 4 */}
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg mx-auto mb-4 flex items-center justify-center border-2 border-orange-300 shadow-lg">
                  <span className="text-orange-600 text-2xl">🔒</span>
                </div>
                <p className="text-gray-600 text-sm font-medium">Garantía Total</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;