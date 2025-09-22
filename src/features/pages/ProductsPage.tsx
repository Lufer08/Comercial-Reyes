import { useEffect, useState } from 'react';
import { supabase } from '../../core/supabaseClient';
import Header from '../../shared/components/Header';
import Footer from '../../shared/components/Footer';
import ProductFilter from '../../shared/components/ProductFilter';

interface ProductVariant {
  id: number;
  color: string;
  price: number;
  stock: number;
  image_url?: string | null;
}

interface Product {
  id: number;
  name: string;
  description?: string | null;
  material?: string | null;
  base_price?: number | null;
  base_stock?: number | null;
  image_url?: string | null;
  has_variants: boolean;
  avg_rating: number;
  total_reviews: number;
  variants: ProductVariant[];
}

interface FilterOptions {
  name?: string;
  material?: string;
  minPrice?: number;
  maxPrice?: number;
  hasVariants?: boolean;
  minRating?: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({});
  const [hasMoreProducts, setHasMoreProducts] = useState(true);
  
  const PRODUCTS_PER_PAGE = 25; // Cambia este valor según prefieras (10, 20, 25, etc.)

  // Función para verificar si hay filtros activos
  const hasActiveFilters = (filters: FilterOptions): boolean => {
    return Object.values(filters).some(value => 
      value !== undefined && value !== '' && value !== null
    );
  };

  // Función para cargar productos sin filtros (usando get_products_paginated)
  const loadProductsPaginated = async (page: number) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Loading paginated products, page:', page);
      
      const { data, error } = await supabase.rpc('get_products_paginated', {
        p_limit: PRODUCTS_PER_PAGE,
        p_offset: page * PRODUCTS_PER_PAGE
      });
      
      if (error) throw error;
      
      console.log('Paginated RPC Response:', data);
      
      const productsData: Product[] = data || [];
      setProducts(productsData);
      
      // Verificar si hay más productos
      setHasMoreProducts(productsData.length === PRODUCTS_PER_PAGE);
      
      console.log('Paginated products loaded:', productsData.length);
    } catch (err) {
      setError('Error al cargar productos');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Función para cargar productos con filtros (usando filter_products)
  const loadProductsFiltered = async (filters: FilterOptions) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Applying filters:', filters);
      
      const { data, error } = await supabase.rpc('filter_products', {
        p_name: filters.name || null,
        p_material: filters.material || null,
        p_min_price: filters.minPrice || null,
        p_max_price: filters.maxPrice || null,
        p_has_variants: filters.hasVariants !== undefined ? filters.hasVariants : null,
        p_min_rating: filters.minRating || null,
        p_limit: PRODUCTS_PER_PAGE, // Para filtros mostramos la misma cantidad que sin filtros
        p_offset: 0
      });
      
      if (error) throw error;
      
      console.log('Filtered RPC Response:', data);
      
      const productsData: Product[] = data || [];
      setProducts(productsData);
      setHasMoreProducts(false); // Para filtros no manejamos paginación por ahora
      
      console.log('Filtered products loaded:', productsData.length);
    } catch (err) {
      setError('Error al filtrar productos');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (filters: FilterOptions) => {
    setActiveFilters(filters);
    setCurrentPage(0); // Reset page when filters change
    
    if (hasActiveFilters(filters)) {
      // Si hay filtros activos, usar filter_products
      await loadProductsFiltered(filters);
    } else {
      // Si no hay filtros, usar get_products_paginated
      await loadProductsPaginated(0);
    }
  };

  // Funciones de navegación
  const goToNextPage = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    loadProductsPaginated(nextPage);
  };

  const goToPreviousPage = () => {
    const prevPage = Math.max(0, currentPage - 1);
    setCurrentPage(prevPage);
    loadProductsPaginated(prevPage);
  };

  useEffect(() => {
    // Load all products initially (no filters)
    loadProductsPaginated(0);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-xl">Cargando productos...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-xl text-red-600">{error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Nuestros Productos</h1>
        
        {/* Componente de filtros */}
        <ProductFilter onFilterChange={handleFilterChange} />
        
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No hay productos disponibles en este momento.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
                  {product.image_url ? (
                    <div className="mb-4">
                      <img 
                        src={product.image_url} 
                        alt={product.name} 
                        className="w-full h-40 object-contain rounded"
                      />
                    </div>
                  ) : (
                    <div className="mb-4">
                      <div className="w-full h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded flex items-center justify-center border-2 border-gray-300">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-gray-400 rounded-full mx-auto mb-2 flex items-center justify-center">
                            <span className="text-white text-lg">📦</span>
                          </div>
                          <span className="text-gray-600 text-sm font-medium">Sin imagen</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <h2 className="text-lg font-semibold mb-2 text-gray-800">{product.name}</h2>
                  
                  {product.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  )}
                  
                  {/* Material */}
                  {product.material && (
                    <div className="mb-2">
                      <span className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full capitalize">
                        {product.material}
                      </span>
                    </div>
                  )}
                  
                  {/* Rating */}
                  {product.total_reviews > 0 && (
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.round(product.avg_rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {product.avg_rating.toFixed(1)} ({product.total_reviews} reseñas)
                      </span>
                    </div>
                  )}
                  
                  {/* Price */}
                  {product.base_price && (
                    <div className="text-xl font-bold text-blue-600 mb-2">
                      ${product.base_price.toFixed(2)}
                    </div>
                  )}
                  
                  {/* Stock */}
                  {product.base_stock !== null && product.base_stock !== undefined && (
                    <div className="text-sm text-gray-600 mb-2">
                      Stock: {product.base_stock > 0 ? `${product.base_stock} disponibles` : 'Agotado'}
                    </div>
                  )}
                  
                  {/* Variants indicator */}
                  {product.has_variants && product.variants && product.variants.length > 0 && (
                    <div className="mb-3">
                      <div className="text-sm text-gray-600 mb-1">
                        {product.variants.length} variantes disponibles
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {product.variants.slice(0, 3).map((variant) => (
                          <span
                            key={variant.id}
                            className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                          >
                            {variant.color}
                          </span>
                        ))}
                        {product.variants.length > 3 && (
                          <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                            +{product.variants.length - 3} más
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Action buttons */}
                  <div className="mt-4">
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                      Ver Detalles
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Controles de Paginación - Solo aparecen cuando NO hay filtros activos */}
            {!hasActiveFilters(activeFilters) && (
              <div className="flex justify-center items-center mt-8 space-x-4">
                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 0}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    currentPage === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  ← Anterior
                </button>
                
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600 font-medium">
                    Página {currentPage + 1}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">
                    {products.length} productos
                  </span>
                </div>
                
                <button
                  onClick={goToNextPage}
                  disabled={!hasMoreProducts}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    !hasMoreProducts
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  Siguiente →
                </button>
              </div>
            )}

            {/* Mensaje informativo cuando hay filtros activos */}
            {hasActiveFilters(activeFilters) && (
              <div className="text-center mt-8">
                <p className="text-gray-600">
                  Mostrando {products.length} productos filtrados
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Limpia los filtros para navegar por páginas
                </p>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}