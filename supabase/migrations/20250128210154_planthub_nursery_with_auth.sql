-- Location: supabase/migrations/20250128210154_planthub_nursery_with_auth.sql
-- Schema Analysis: No existing schema - creating complete plant nursery marketplace
-- Integration Type: Full schema creation with authentication
-- Dependencies: auth.users (Supabase provided)

-- 1. Types and Enums
CREATE TYPE public.user_role AS ENUM ('admin', 'seller', 'customer');
CREATE TYPE public.plant_category AS ENUM ('flowering', 'foliage', 'succulent', 'herb', 'tree', 'vegetable', 'fruit', 'exotic');
CREATE TYPE public.plant_size AS ENUM ('small', 'medium', 'large');
CREATE TYPE public.order_status AS ENUM ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled');
CREATE TYPE public.listing_status AS ENUM ('active', 'inactive', 'sold_out', 'pending_approval');

-- 2. Core Tables

-- User profiles table (critical intermediary for PostgREST compatibility)
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    role public.user_role DEFAULT 'customer'::public.user_role,
    bio TEXT,
    avatar_url TEXT,
    address JSONB,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Plant listings table
CREATE TABLE public.plant_listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    category public.plant_category NOT NULL,
    size public.plant_size DEFAULT 'medium'::public.plant_size,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    quantity INTEGER DEFAULT 1 CHECK (quantity >= 0),
    scientific_name TEXT,
    care_instructions TEXT,
    light_requirements TEXT,
    watering_schedule TEXT,
    images TEXT[] DEFAULT '{}',
    status public.listing_status DEFAULT 'pending_approval'::public.listing_status,
    featured BOOLEAN DEFAULT false,
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
    status public.order_status DEFAULT 'pending'::public.order_status,
    shipping_address JSONB NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Order items table
CREATE TABLE public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    plant_listing_id UUID REFERENCES public.plant_listings(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price_per_unit DECIMAL(10,2) NOT NULL CHECK (price_per_unit >= 0),
    subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal >= 0),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Reviews table
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plant_listing_id UUID REFERENCES public.plant_listings(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Favorites table
CREATE TABLE public.favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    plant_listing_id UUID REFERENCES public.plant_listings(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, plant_listing_id)
);

-- 3. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_plant_listings_seller_id ON public.plant_listings(seller_id);
CREATE INDEX idx_plant_listings_category ON public.plant_listings(category);
CREATE INDEX idx_plant_listings_status ON public.plant_listings(status);
CREATE INDEX idx_plant_listings_featured ON public.plant_listings(featured);
CREATE INDEX idx_orders_customer_id ON public.orders(customer_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX idx_order_items_plant_listing_id ON public.order_items(plant_listing_id);
CREATE INDEX idx_reviews_plant_listing_id ON public.reviews(plant_listing_id);
CREATE INDEX idx_reviews_customer_id ON public.reviews(customer_id);
CREATE INDEX idx_favorites_user_id ON public.favorites(user_id);
CREATE INDEX idx_favorites_plant_listing_id ON public.favorites(plant_listing_id);

-- 4. Functions (must be created before RLS policies)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer')::public.user_role
  );
  RETURN NEW;
END;
$$;

-- Update timestamp function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- 5. Triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_plant_listings_updated_at
  BEFORE UPDATE ON public.plant_listings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. Enable Row Level Security
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plant_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- 7. RLS Policies

-- Pattern 1: Core user table (user_profiles) - Simple only, no functions
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 4: Public read, private write for plant listings
CREATE POLICY "public_can_read_plant_listings"
ON public.plant_listings
FOR SELECT
TO public
USING (status = 'active'::public.listing_status);

CREATE POLICY "sellers_manage_own_plant_listings"
ON public.plant_listings
FOR ALL
TO authenticated
USING (seller_id = auth.uid())
WITH CHECK (seller_id = auth.uid());

-- Pattern 2: Simple user ownership for orders
CREATE POLICY "users_manage_own_orders"
ON public.orders
FOR ALL
TO authenticated
USING (customer_id = auth.uid())
WITH CHECK (customer_id = auth.uid());

-- Order items - users can view/manage items of their own orders
CREATE POLICY "users_can_view_own_order_items"
ON public.order_items
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = order_id AND o.customer_id = auth.uid()
  )
);

CREATE POLICY "users_can_manage_pending_order_items"
ON public.order_items
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = order_id AND o.customer_id = auth.uid() AND o.status = 'pending'::public.order_status
  )
);

-- Pattern 2: Simple user ownership for reviews
CREATE POLICY "users_manage_own_reviews"
ON public.reviews
FOR ALL
TO authenticated
USING (customer_id = auth.uid())
WITH CHECK (customer_id = auth.uid());

CREATE POLICY "public_can_read_reviews"
ON public.reviews
FOR SELECT
TO public
USING (true);

-- Pattern 2: Simple user ownership for favorites
CREATE POLICY "users_manage_own_favorites"
ON public.favorites
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- 8. Complete Mock Data
DO $$
DECLARE
    admin_uuid UUID := gen_random_uuid();
    seller_uuid UUID := gen_random_uuid();
    customer_uuid UUID := gen_random_uuid();
    plant1_uuid UUID := gen_random_uuid();
    plant2_uuid UUID := gen_random_uuid();
    plant3_uuid UUID := gen_random_uuid();
    order1_uuid UUID := gen_random_uuid();
BEGIN
    -- Create auth users with required fields
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (admin_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'admin@planthub.com', crypt('MockPassword123!', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Plant Hub Admin", "role": "admin"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (seller_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'seller@planthub.com', crypt('MockPassword123!', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Green Thumb Nursery", "role": "seller"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (customer_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'customer@planthub.com', crypt('MockPassword123!', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Jane Garden Lover", "role": "customer"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create plant listings
    INSERT INTO public.plant_listings (
        id, seller_id, title, description, category, size, price, quantity,
        scientific_name, care_instructions, light_requirements, watering_schedule, 
        status, featured, images
    ) VALUES
        (plant1_uuid, seller_uuid, 'Monstera Deliciosa', 
         'Beautiful Swiss cheese plant perfect for indoor decoration. Large, glossy leaves with natural fenestrations.',
         'foliage', 'large', 45.99, 12,
         'Monstera deliciosa', 
         'Water when top soil feels dry. Loves humidity and occasional misting.',
         'Bright, indirect light. Avoid direct sunlight.',
         'Weekly watering, adjust based on season.',
         'active', true, 
         '{"/images/monstera-1.jpg", "/images/monstera-2.jpg"}'),
        (plant2_uuid, seller_uuid, 'Snake Plant', 
         'Low-maintenance succulent perfect for beginners. Tolerates low light and infrequent watering.',
         'succulent', 'medium', 24.99, 8,
         'Sansevieria trifasciata',
         'Very low maintenance. Water sparingly and avoid overwatering.',
         'Can tolerate low to bright light conditions.',
         'Every 2-3 weeks, less in winter.',
         'active', false,
         '{"/images/snake-plant-1.jpg"}'),
        (plant3_uuid, seller_uuid, 'Fiddle Leaf Fig', 
         'Statement plant with large, violin-shaped leaves. Perfect centerpiece for any room.',
         'tree', 'large', 89.99, 5,
         'Ficus lyrata',
         'Consistent watering schedule. Clean leaves regularly for best appearance.',
         'Bright, filtered light. Rotate weekly for even growth.',
         'Weekly watering when top inch of soil is dry.',
         'active', true,
         '{"/images/fiddle-leaf-1.jpg", "/images/fiddle-leaf-2.jpg", "/images/fiddle-leaf-3.jpg"}');

    -- Create sample order
    INSERT INTO public.orders (id, customer_id, total_amount, status, shipping_address, notes)
    VALUES (
        order1_uuid, customer_uuid, 70.98, 'confirmed',
        '{"street": "123 Garden St", "city": "Plant City", "state": "FL", "zip": "12345", "country": "USA"}'::jsonb,
        'Please handle with care. First-time plant parent!'
    );

    -- Create order items
    INSERT INTO public.order_items (order_id, plant_listing_id, quantity, price_per_unit, subtotal)
    VALUES 
        (order1_uuid, plant1_uuid, 1, 45.99, 45.99),
        (order1_uuid, plant2_uuid, 1, 24.99, 24.99);

    -- Create sample reviews
    INSERT INTO public.reviews (plant_listing_id, customer_id, rating, comment)
    VALUES 
        (plant2_uuid, customer_uuid, 5, 'Perfect plant for beginners! Arrived healthy and well-packaged. Highly recommend Green Thumb Nursery!'),
        (plant1_uuid, customer_uuid, 4, 'Beautiful Monstera! Slight damage during shipping but seller was very responsive.');

    -- Create favorites
    INSERT INTO public.favorites (user_id, plant_listing_id)
    VALUES 
        (customer_uuid, plant3_uuid);

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error: %', SQLERRM;
END $$;

-- 9. Helper functions for data access
CREATE OR REPLACE FUNCTION public.get_featured_plants()
RETURNS TABLE(
    id UUID,
    title TEXT,
    price DECIMAL(10,2),
    category TEXT,
    images TEXT[],
    seller_name TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT 
    pl.id,
    pl.title,
    pl.price,
    pl.category::TEXT,
    pl.images,
    up.full_name as seller_name
FROM public.plant_listings pl
JOIN public.user_profiles up ON pl.seller_id = up.id
WHERE pl.status = 'active' AND pl.featured = true
ORDER BY pl.created_at DESC;
$$;

CREATE OR REPLACE FUNCTION public.search_plants(search_term TEXT)
RETURNS TABLE(
    id UUID,
    title TEXT,
    description TEXT,
    price DECIMAL(10,2),
    category TEXT,
    images TEXT[],
    seller_name TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT 
    pl.id,
    pl.title,
    pl.description,
    pl.price,
    pl.category::TEXT,
    pl.images,
    up.full_name as seller_name
FROM public.plant_listings pl
JOIN public.user_profiles up ON pl.seller_id = up.id
WHERE pl.status = 'active' 
AND (
    pl.title ILIKE '%' || search_term || '%' 
    OR pl.description ILIKE '%' || search_term || '%'
    OR pl.scientific_name ILIKE '%' || search_term || '%'
)
ORDER BY pl.featured DESC, pl.created_at DESC;
$$;