-- =========================================================================
-- RPC para filtrar productos con paginación (LIMIT + OFFSET personalizable)
-- =========================================================================
CREATE OR REPLACE FUNCTION public.filter_products(
    p_name TEXT DEFAULT NULL,             -- filtrar por nombre
    p_material TEXT DEFAULT NULL,         -- filtrar por material
    p_min_price NUMERIC DEFAULT NULL,     -- rango de precio mínimo
    p_max_price NUMERIC DEFAULT NULL,     -- rango de precio máximo
    p_has_variants BOOLEAN DEFAULT NULL,  -- productos con variantes o no
    p_min_rating INT DEFAULT NULL,        -- filtro por rating promedio

    -- 👇 AQUÍ CAMBIAS EL NÚMERO DE RESULTADOS POR PÁGINA
    p_limit INT DEFAULT 25,               -- cantidad máxima de resultados (ej. 10, 20, 25)
    p_offset INT DEFAULT 0                -- desde qué posición continuar
)
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    WITH base_products AS (
        SELECT
            p.id,
            p.name,
            p.description,
            p.material,
            p.base_price,
            p.base_stock,
            p.image_url,
            p.has_variants,
            COALESCE(AVG(r.rating), 0) AS avg_rating,
            COUNT(r.id) AS total_reviews
        FROM products p
        LEFT JOIN reviews r 
            ON r.product_id = p.id AND r.is_deleted = FALSE
        WHERE p.is_deleted = FALSE
        GROUP BY p.id
    ),
    filtered AS (
        SELECT bp.*
        FROM base_products bp
        WHERE (p_name IS NULL OR bp.name ILIKE '%' || p_name || '%')
          AND (p_material IS NULL OR bp.material = p_material)
          AND (p_min_price IS NULL OR bp.base_price >= p_min_price)
          AND (p_max_price IS NULL OR bp.base_price <= p_max_price)
          AND (p_has_variants IS NULL OR bp.has_variants = p_has_variants)
          AND (p_min_rating IS NULL OR bp.avg_rating >= p_min_rating)
    ),
    limited AS (
        SELECT *
        FROM filtered
        ORDER BY id ASC
        LIMIT p_limit OFFSET p_offset   -- 👈 AQUÍ SE USA EL LÍMITE Y EL OFFSET
    ),
    variants AS (
        SELECT
            v.product_id,
            jsonb_agg(
                jsonb_build_object(
                    'id', v.id,
                    'color', v.color,
                    'price', v.price,
                    'stock', v.stock,
                    'image_url', v.image_url
                )
            ) AS variant_list
        FROM product_variants v
        WHERE v.is_deleted = FALSE
        GROUP BY v.product_id
    )
    SELECT jsonb_agg(
        jsonb_build_object(
            'id', l.id,
            'name', l.name,
            'description', l.description,
            'material', l.material,
            'base_price', l.base_price,
            'base_stock', l.base_stock,
            'image_url', l.image_url,
            'has_variants', l.has_variants,
            'avg_rating', l.avg_rating,
            'total_reviews', l.total_reviews,
            'variants', COALESCE(v.variant_list, '[]'::jsonb)
        )
    )
    INTO result
    FROM limited l
    LEFT JOIN variants v ON v.product_id = l.id;

    RETURN COALESCE(result, '[]'::jsonb);
END;
$$ LANGUAGE plpgsql STABLE;


-- =========================================================================
-- RPC para autocompletado de productos (máx. 5 resultados, sin variants)
-- =========================================================================
CREATE OR REPLACE FUNCTION public.search_products_autocomplete(
    p_query TEXT
)
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    WITH matches AS (
        SELECT
            p.id,
            p.name,
            p.image_url,
            p.base_price
        FROM products p
        WHERE p.is_deleted = FALSE
          AND p.name ILIKE '%' || p_query || '%'
        ORDER BY p.name ASC
        LIMIT 5  -- 👈 máximo 5 resultados para la barra de búsqueda
    )
    SELECT jsonb_agg(
        jsonb_build_object(
            'id', m.id,
            'name', m.name,
            'image_url', m.image_url,
            'base_price', m.base_price
        )
    )
    INTO result
    FROM matches m;

    RETURN COALESCE(result, '[]'::jsonb);
END;
$$ LANGUAGE plpgsql STABLE;

-- =========================================================================
-- RPC para obtener productos paginados (25 por defecto)
-- =========================================================================
CREATE OR REPLACE FUNCTION public.get_products_paginated(
    p_limit INT DEFAULT 25,   -- 👈 Cambia este valor si quieres de 20 en 20 o 10 en 10
    p_offset INT DEFAULT 0    -- 👈 Desde dónde comenzar (0 = primeros, 25 = siguientes)
)
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    WITH prod AS (
        SELECT
            p.id,
            p.name,
            p.description,
            p.material,
            p.base_price,
            p.base_stock,
            p.image_url,
            p.has_variants
        FROM products p
        WHERE p.is_deleted = FALSE
        ORDER BY p.id ASC
        LIMIT p_limit OFFSET p_offset   -- 👈 Aquí aplicamos la paginación
    )
    SELECT jsonb_agg(
        jsonb_build_object(
            'id', pr.id,
            'name', pr.name,
            'description', pr.description,
            'material', pr.material,
            'base_price', pr.base_price,
            'base_stock', pr.base_stock,
            'image_url', pr.image_url,
            'has_variants', pr.has_variants
        )
    )
    INTO result
    FROM prod pr;

    RETURN COALESCE(result, '[]'::jsonb);
END;
$$ LANGUAGE plpgsql STABLE;
