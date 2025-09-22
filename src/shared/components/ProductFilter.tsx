import React, { useState, useEffect, useRef } from 'react';
import { HiChevronDown, HiSearch } from 'react-icons/hi';

interface FilterOptions {
  name?: string;
  material?: string;
  minPrice?: number;
  maxPrice?: number;
  hasVariants?: boolean;
  minRating?: number;
}

interface FilterProps {
  onFilterChange: (filters: FilterOptions) => void;
}

const ProductFilter: React.FC<FilterProps> = ({ onFilterChange }) => {
  const [openFilters, setOpenFilters] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [searchName, setSearchName] = useState('');
  const filterRef = useRef<HTMLDivElement>(null);

  // Configuración de materiales - mapeo único
  const materialConfig = [
    { display: 'Barro', value: 'Barro' },
    { display: 'Acero', value: 'Acero' },
    { display: 'Madera', value: 'Madera' },
    { display: 'Aluminio', value: 'Aluminio' },
    { display: 'Ceramica', value: 'Ceramica' },
    { display: 'Vidrio', value: 'Vidrio' }
  ];

  const priceRanges = [
    { id: 'under-50', label: 'Menos de $50', min: 0, max: 50 },
    { id: '50-100', label: '$50 - $100', min: 50, max: 100 },
    { id: '100-200', label: '$100 - $200', min: 100, max: 200 },
    { id: '200-500', label: '$200 - $500', min: 200, max: 500 },
    { id: 'over-500', label: 'Más de $500', min: 500, max: null }
  ];

  // Debug: Monitor filter changes
  useEffect(() => {
    console.log('Current filters state:', filters);
    console.log('Current searchName state:', searchName);
  }, [filters, searchName]);

  // Cerrar dropdowns al hacer click afuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setOpenFilters([]);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Funciones de manejo de filtros
  const toggleFilter = (filterId: string) => {
    setOpenFilters(prev => {
      if (prev.includes(filterId)) {
        // Si el filtro está abierto, lo cerramos
        return prev.filter(id => id !== filterId);
      } else {
        // Si el filtro está cerrado, cerramos todos los otros y abrimos este
        return [filterId];
      }
    });
  };

  const handleMaterialChange = (materialValue: string) => {
    const newFilters = { 
      ...filters, 
      material: filters.material === materialValue ? undefined : materialValue 
    };
    console.log('Material changed to:', materialValue, 'New filters:', newFilters);
    setFilters(newFilters);
  };

  const handlePriceRangeChange = (range: typeof priceRanges[0]) => {
    // Si ya está seleccionado el mismo rango, lo deseleccionamos
    const isCurrentlySelected = filters.minPrice === range.min && 
                               filters.maxPrice === (range.max === null ? undefined : range.max);
    
    const newFilters = isCurrentlySelected ? {
      ...filters,
      minPrice: undefined,
      maxPrice: undefined
    } : {
      ...filters, 
      minPrice: range.min,
      maxPrice: range.max === null ? undefined : range.max
    };
    console.log('Price range changed:', range, 'Deselected:', isCurrentlySelected, 'New filters:', newFilters);
    setFilters(newFilters);
  };

  const handleVariantsChange = (hasVariants: boolean) => {
    // Si ya está seleccionado el mismo valor, lo deseleccionamos
    const isCurrentlySelected = filters.hasVariants === hasVariants;
    
    const newFilters = isCurrentlySelected ? {
      ...filters,
      hasVariants: undefined
    } : {
      ...filters, 
      hasVariants: hasVariants
    };
    console.log('Variants changed:', hasVariants, 'Deselected:', isCurrentlySelected, 'New filters:', newFilters);
    setFilters(newFilters);
  };

  const handleRatingChange = (rating: number) => {
    // Si ya está seleccionado el mismo rating, lo deseleccionamos
    const isCurrentlySelected = filters.minRating === rating;
    
    const newFilters = isCurrentlySelected ? {
      ...filters,
      minRating: undefined
    } : {
      ...filters, 
      minRating: rating
    };
    console.log('Rating changed:', rating, 'Deselected:', isCurrentlySelected, 'New filters:', newFilters);
    setFilters(newFilters);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchName(value);
    const newFilters = { ...filters, name: value || undefined };
    setFilters(newFilters);
  };

  const applyFilters = () => {
    console.log('Applying filters from ProductFilter:', filters);
    onFilterChange(filters);
  };

  const clearAllFilters = () => {
    const emptyFilters = {};
    setFilters(emptyFilters);
    setSearchName('');
    onFilterChange(emptyFilters);
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter(value => value !== undefined && value !== '').length;
  };

  // Helper para obtener el nombre display del material
  const getMaterialDisplayName = (materialValue: string) => {
    return materialConfig.find(m => m.value === materialValue)?.display || materialValue;
  };

  return (
    <div ref={filterRef} className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Filtros</h2>
        {getActiveFiltersCount() > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Limpiar todo ({getActiveFiltersCount()})
          </button>
        )}
      </div>

      {/* Búsqueda por nombre */}
      <div className="mb-6">
        <div className="relative">
          <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar productos por nombre..."
            value={searchName}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Grupos de filtros */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Filtro Material */}
        <div className="relative">
          <button
            onClick={() => toggleFilter('material')}
            className="w-full px-4 py-3 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 border-2 border-gray-200 hover:border-blue-300 rounded-lg flex items-center justify-between text-left transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <span className="font-medium text-gray-700 hover:text-blue-800">Material</span>
            <HiChevronDown 
              className={`w-5 h-5 text-gray-400 hover:text-blue-600 transition-all duration-200 ${
                openFilters.includes('material') ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {openFilters.includes('material') && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-200 rounded-lg shadow-xl z-20 overflow-hidden">
              <div className="p-4 space-y-2 max-h-60 overflow-y-auto">
                {materialConfig.map(({ display, value }) => (
                  <label
                    key={value}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-blue-50 p-3 rounded-lg transition-colors group"
                  >
                    <input
                      type="checkbox"
                      checked={filters.material === value}
                      onChange={() => handleMaterialChange(value)}
                      className="text-blue-600 focus:ring-blue-500 focus:ring-2 rounded scale-110"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-blue-800 font-medium">{display}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Filtro Precio */}
        <div className="relative">
          <button
            onClick={() => toggleFilter('price')}
            className="w-full px-4 py-3 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 border-2 border-gray-200 hover:border-blue-300 rounded-lg flex items-center justify-between text-left transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <span className="font-medium text-gray-700 hover:text-blue-800">Rango de Precio</span>
            <HiChevronDown 
              className={`w-5 h-5 text-gray-400 hover:text-blue-600 transition-all duration-200 ${
                openFilters.includes('price') ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {openFilters.includes('price') && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-200 rounded-lg shadow-xl z-20 overflow-hidden">
              <div className="p-4 space-y-2 max-h-60 overflow-y-auto">
                {priceRanges.map(range => (
                  <label
                    key={range.id}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-blue-50 p-3 rounded-lg transition-colors group"
                  >
                    <input
                      type="checkbox"
                      checked={filters.minPrice === range.min && 
                               filters.maxPrice === (range.max === null ? undefined : range.max)}
                      onChange={() => handlePriceRangeChange(range)}
                      className="text-blue-600 focus:ring-blue-500 focus:ring-2 rounded scale-110"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-blue-800 font-medium">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Filtro Variantes */}
        <div className="relative">
          <button
            onClick={() => toggleFilter('hasVariants')}
            className="w-full px-4 py-3 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 border-2 border-gray-200 hover:border-blue-300 rounded-lg flex items-center justify-between text-left transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <span className="font-medium text-gray-700 hover:text-blue-800">Tipo de Producto</span>
            <HiChevronDown 
              className={`w-5 h-5 text-gray-400 hover:text-blue-600 transition-all duration-200 ${
                openFilters.includes('hasVariants') ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {openFilters.includes('hasVariants') && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-200 rounded-lg shadow-xl z-20 overflow-hidden">
              <div className="p-4 space-y-2">
                <label className="flex items-center space-x-3 cursor-pointer hover:bg-blue-50 p-3 rounded-lg transition-colors group">
                  <input
                    type="checkbox"
                    checked={filters.hasVariants === true}
                    onChange={() => handleVariantsChange(true)}
                    className="text-blue-600 focus:ring-blue-500 focus:ring-2 rounded scale-110"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-800 font-medium">Con Variantes</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer hover:bg-blue-50 p-3 rounded-lg transition-colors group">
                  <input
                    type="checkbox"
                    checked={filters.hasVariants === false}
                    onChange={() => handleVariantsChange(false)}
                    className="text-blue-600 focus:ring-blue-500 focus:ring-2 rounded scale-110"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-800 font-medium">Sin Variantes</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Filtro Rating */}
        <div className="relative">
          <button
            onClick={() => toggleFilter('rating')}
            className="w-full px-4 py-3 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 border-2 border-gray-200 hover:border-blue-300 rounded-lg flex items-center justify-between text-left transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <span className="font-medium text-gray-700 hover:text-blue-800">Calificación Mínima</span>
            <HiChevronDown 
              className={`w-5 h-5 text-gray-400 hover:text-blue-600 transition-all duration-200 ${
                openFilters.includes('rating') ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {openFilters.includes('rating') && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-200 rounded-lg shadow-xl z-20 overflow-hidden">
              <div className="p-4 space-y-2 max-h-60 overflow-y-auto">
                {[1, 2, 3, 4, 5].map(rating => (
                  <label
                    key={rating}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-blue-50 p-3 rounded-lg transition-colors group"
                  >
                    <input
                      type="checkbox"
                      checked={filters.minRating === rating}
                      onChange={() => handleRatingChange(rating)}
                      className="text-blue-600 focus:ring-blue-500 focus:ring-2 rounded scale-110"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-blue-800 font-medium">
                      {rating} estrella{rating > 1 ? 's' : ''} o más
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filtros activos */}
      {getActiveFiltersCount() > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700 font-medium mb-2">Filtros activos:</p>
          <div className="flex flex-wrap gap-2 text-xs">
            {filters.name && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                Nombre: "{filters.name}"
              </span>
            )}
            {filters.material && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                Material: {getMaterialDisplayName(filters.material)}
              </span>
            )}
            {(filters.minPrice !== undefined || filters.maxPrice !== undefined) && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                Precio: ${filters.minPrice || 0} - ${filters.maxPrice || '∞'}
              </span>
            )}
            {filters.hasVariants !== undefined && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                {filters.hasVariants ? 'Con Variantes' : 'Sin Variantes'}
              </span>
            )}
            {filters.minRating && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                Rating: {filters.minRating}+ estrellas
              </span>
            )}
          </div>
        </div>
      )}

      {/* Botón de aplicar filtros */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={applyFilters}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Aplicar Filtros ({getActiveFiltersCount()})
        </button>
      </div>
    </div>
  );
};

export default ProductFilter;