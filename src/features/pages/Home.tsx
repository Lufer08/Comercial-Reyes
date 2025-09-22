
import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiStar, HiShieldCheck, HiTruck, HiHeart, HiUsers, HiGift } from 'react-icons/hi';
import Header from '../../shared/components/Header';
import Footer from '../../shared/components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white py-20 lg:py-32">
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-lg">
                Bienvenidos a <span className="text-blue-200">Comercial Reyes</span>
              </h1>
              <p className="text-xl md:text-2xl font-light mb-8 leading-relaxed">
                [SLOGAN PRINCIPAL] - Tu destino ideal para productos de cocina de alta calidad. 
                Descubre nuestra amplia gama de utensilios, electrodomésticos y accesorios.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to="/products" 
                  className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  Ver Productos <HiArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/about" 
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Conocer Más
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-gray-100 to-gray-300 rounded-xl flex items-center justify-center h-80 border-2 border-white border-opacity-30">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl">🏪</span>
                    </div>
                    <span className="text-gray-700 text-xl font-semibold block">Imagen Hero</span>
                    <span className="text-gray-500 text-sm">Tienda/Producto Principal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Características Principales */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              ¿Por qué elegir Comercial Reyes?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HiShieldCheck className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Calidad Garantizada</h3>
                <p className="text-gray-600 leading-relaxed">
                  [TEXTO CALIDAD] - Productos certificados de las mejores marcas 
                  con garantía de calidad y durabilidad.
                </p>
              </div>

              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HiTruck className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Envío Rápido</h3>
                <p className="text-gray-600 leading-relaxed">
                  [TEXTO ENVÍO] - Entrega rápida y segura a todo el país. 
                  Envío gratis en compras superiores a [MONTO].
                </p>
              </div>

              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HiHeart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Atención Personalizada</h3>
                <p className="text-gray-600 leading-relaxed">
                  [TEXTO ATENCIÓN] - Nuestro equipo está aquí para ayudarte 
                  a encontrar exactamente lo que necesitas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Productos Destacados */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Productos Destacados
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubre nuestra selección de productos más populares y mejor valorados por nuestros clientes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {/* Producto 1 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="aspect-w-1 aspect-h-1 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg mb-4 flex items-center justify-center h-48 border-2 border-blue-200">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-xl">🍳</span>
                    </div>
                    <span className="text-blue-700 text-sm font-medium">Producto 1</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Producto Destacado 1</h3>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">(4.9)</span>
                </div>
                <p className="text-blue-600 font-bold text-xl">$99.99</p>
              </div>

              {/* Producto 2 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="aspect-w-1 aspect-h-1 bg-gradient-to-br from-green-50 to-green-100 rounded-lg mb-4 flex items-center justify-center h-48 border-2 border-green-200">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-xl">🥘</span>
                    </div>
                    <span className="text-green-700 text-sm font-medium">Producto 2</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Producto Destacado 2</h3>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">(4.8)</span>
                </div>
                <p className="text-blue-600 font-bold text-xl">$79.99</p>
              </div>

              {/* Producto 3 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="aspect-w-1 aspect-h-1 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg mb-4 flex items-center justify-center h-48 border-2 border-purple-200">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-xl">🧰</span>
                    </div>
                    <span className="text-purple-700 text-sm font-medium">Producto 3</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Producto Destacado 3</h3>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">(4.7)</span>
                </div>
                <p className="text-blue-600 font-bold text-xl">$129.99</p>
              </div>

              {/* Producto 4 */}
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="aspect-w-1 aspect-h-1 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg mb-4 flex items-center justify-center h-48 border-2 border-orange-200">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-xl">🔪</span>
                    </div>
                    <span className="text-orange-700 text-sm font-medium">Producto 4</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Producto Destacado 4</h3>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">(4.9)</span>
                </div>
                <p className="text-blue-600 font-bold text-xl">$59.99</p>
              </div>
            </div>

            <div className="text-center">
              <Link 
                to="/products" 
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
              >
                Ver Todos los Productos <HiArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Categorías Principales */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
              Explora Nuestras Categorías
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Categoría 1 */}
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow group cursor-pointer">
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center h-64 border-2 border-red-300">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-3xl">🍳</span>
                    </div>
                    <span className="text-red-700 text-lg font-semibold">Utensilios</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Utensilios de Cocina</h3>
                  <p className="text-gray-200">Sartenes, ollas y utensilios esenciales</p>
                </div>
              </div>

              {/* Categoría 2 */}
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow group cursor-pointer">
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center h-64 border-2 border-green-300">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-3xl">⚡</span>
                    </div>
                    <span className="text-green-700 text-lg font-semibold">Electrodomésticos</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Electrodomésticos</h3>
                  <p className="text-gray-200">Licuadoras, batidoras y más equipos</p>
                </div>
              </div>

              {/* Categoría 3 */}
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow group cursor-pointer">
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center h-64 border-2 border-blue-300">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-3xl">🏺</span>
                    </div>
                    <span className="text-blue-700 text-lg font-semibold">Decoración</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Decoración y Accesorios</h3>
                  <p className="text-gray-200">Elementos decorativos para tu cocina</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">
              Lo que dicen nuestros clientes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonio 1 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white mb-4 leading-relaxed">
                  "Excelente calidad y atención. Los productos llegaron perfectos y en tiempo récord. 
                  Definitivamente volveré a comprar."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mr-4 flex items-center justify-center border-2 border-white">
                    <span className="text-white text-lg font-bold">M</span>
                  </div>
                  <div>
                    <p className="font-bold">María González</p>
                    <p className="text-blue-200 text-sm">Cliente Frecuente</p>
                  </div>
                </div>
              </div>

              {/* Testimonio 2 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white mb-4 leading-relaxed">
                  "La mejor experiencia de compra online que he tenido. La variedad de productos es increíble 
                  y los precios son muy competitivos."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full mr-4 flex items-center justify-center border-2 border-white">
                    <span className="text-white text-lg font-bold">J</span>
                  </div>
                  <div>
                    <p className="font-bold">Juan Pérez</p>
                    <p className="text-blue-200 text-sm">Cliente Nuevo</p>
                  </div>
                </div>
              </div>

              {/* Testimonio 3 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white mb-4 leading-relaxed">
                  "Productos de excelente calidad a precios muy competitivos. El servicio al cliente es 
                  excepcional. Volveré a comprar sin duda."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mr-4 flex items-center justify-center border-2 border-white">
                    <span className="text-white text-lg font-bold">A</span>
                  </div>
                  <div>
                    <p className="font-bold">Ana Rodríguez</p>
                    <p className="text-blue-200 text-sm">Cliente Premium</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Estadísticas */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiUsers className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">1,250+</h3>
                <p className="text-gray-600">Clientes Satisfechos</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiGift className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">5,800+</h3>
                <p className="text-gray-600">Productos Vendidos</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiStar className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">4.8</h3>
                <p className="text-gray-600">Calificación Promedio</p>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiShieldCheck className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">98%</h3>
                <p className="text-gray-600">Productos Garantizados</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Final */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-6">
              ¿Listo para equipar tu cocina?
            </h2>
            <p className="text-xl mb-8 leading-relaxed">
              Descubre nuestra amplia gama de productos y encuentra todo lo que necesitas 
              para hacer de tu cocina el corazón de tu hogar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/products" 
                className="bg-white text-blue-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
              >
                Explorar Catálogo <HiArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/about" 
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-800 transition-colors inline-flex items-center justify-center"
              >
                Conocer Más
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
