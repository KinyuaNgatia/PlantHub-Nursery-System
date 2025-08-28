import { supabase } from '../lib/supabase';

// Plant listings helpers
export const getPlantListings = async (filters = {}) => {
  try {
    let query = supabase?.from('plant_listings')?.select(`
        *,
        seller:user_profiles(full_name, avatar_url),
        reviews(rating)
      `)?.eq('status', 'active');

    if (filters?.category) {
      query = query?.eq('category', filters?.category);
    }

    if (filters?.size) {
      query = query?.eq('size', filters?.size);
    }

    if (filters?.minPrice) {
      query = query?.gte('price', filters?.minPrice);
    }

    if (filters?.maxPrice) {
      query = query?.lte('price', filters?.maxPrice);
    }

    const { data, error } = await query?.order('featured', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching plant listings:', error);
    return { data: null, error };
  }
};

export const getFeaturedPlants = async () => {
  try {
    const { data, error } = await supabase?.rpc('get_featured_plants');

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching featured plants:', error);
    return { data: null, error };
  }
};

export const searchPlants = async (searchTerm) => {
  try {
    const { data, error } = await supabase?.rpc('search_plants', { search_term: searchTerm });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error searching plants:', error);
    return { data: null, error };
  }
};

export const getPlantById = async (id) => {
  try {
    const { data, error } = await supabase?.from('plant_listings')?.select(`
        *,
        seller:user_profiles(full_name, avatar_url, email),
        reviews(
          *,
          customer:user_profiles(full_name)
        )
      `)?.eq('id', id)?.single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching plant details:', error);
    return { data: null, error };
  }
};

// User profile helpers
export const getUserProfile = async (userId) => {
  try {
    const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return { data: null, error };
  }
};

export const updateUserProfile = async (userId, updates) => {
  try {
    const { data, error } = await supabase?.from('user_profiles')?.update(updates)?.eq('id', userId)?.select()?.single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error updating user profile:', error);
    return { data: null, error };
  }
};

// Order helpers
export const createOrder = async (orderData) => {
  try {
    const { data, error } = await supabase?.from('orders')?.insert(orderData)?.select()?.single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error creating order:', error);
    return { data: null, error };
  }
};

export const getUserOrders = async (userId) => {
  try {
    const { data, error } = await supabase?.from('orders')?.select(`
        *,
        order_items(
          *,
          plant_listing:plant_listings(title, images)
        )
      `)?.eq('customer_id', userId)?.order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching user orders:', error);
    return { data: null, error };
  }
};

// Favorites helpers
export const addToFavorites = async (userId, plantListingId) => {
  try {
    const { data, error } = await supabase?.from('favorites')?.insert({ user_id: userId, plant_listing_id: plantListingId })?.select()?.single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return { data: null, error };
  }
};

export const removeFromFavorites = async (userId, plantListingId) => {
  try {
    const { error } = await supabase?.from('favorites')?.delete()?.eq('user_id', userId)?.eq('plant_listing_id', plantListingId);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return { error };
  }
};

export const getUserFavorites = async (userId) => {
  try {
    const { data, error } = await supabase?.from('favorites')?.select(`
        *,
        plant_listing:plant_listings(
          *,
          seller:user_profiles(full_name)
        )
      `)?.eq('user_id', userId)?.order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching user favorites:', error);
    return { data: null, error };
  }
};

// Reviews helpers
export const createReview = async (reviewData) => {
  try {
    const { data, error } = await supabase?.from('reviews')?.insert(reviewData)?.select(`
        *,
        customer:user_profiles(full_name)
      `)?.single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error creating review:', error);
    return { data: null, error };
  }
};

// Real-time subscriptions
export const subscribeToPlantListings = (callback) => {
  const subscription = supabase?.channel('plant_listings_changes')?.on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'plant_listings' },
      callback
    )?.subscribe();

  return subscription;
};

export const subscribeToOrders = (userId, callback) => {
  const subscription = supabase?.channel(`user_orders_${userId}`)?.on(
      'postgres_changes',
      { 
        event: '*', 
        schema: 'public', 
        table: 'orders',
        filter: `customer_id=eq.${userId}`
      },
      callback
    )?.subscribe();

  return subscription;
};