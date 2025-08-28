import { useState, useEffect } from 'react';
import { getPlantListings, getFeaturedPlants, searchPlants, subscribeToPlantListings } from '../utils/supabaseHelpers';

export const usePlants = (filters = {}) => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPlants = async () => {
    try {
      setLoading(true);
      const { data, error } = await getPlantListings(filters);
      
      if (error) {
        setError(error?.message);
      } else {
        setPlants(data || []);
        setError(null);
      }
    } catch (err) {
      setError(err?.message || 'Failed to fetch plants');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlants();
  }, [JSON.stringify(filters)]);

  // Subscribe to real-time updates
  useEffect(() => {
    const subscription = subscribeToPlantListings((payload) => {
      const { eventType, new: newRecord, old: oldRecord } = payload;
      
      setPlants(currentPlants => {
        switch (eventType) {
          case 'INSERT':
            return [...currentPlants, newRecord];
          case 'UPDATE':
            return currentPlants?.map(plant => 
              plant?.id === newRecord?.id ? { ...plant, ...newRecord } : plant
            );
          case 'DELETE':
            return currentPlants?.filter(plant => plant?.id !== oldRecord?.id);
          default:
            return currentPlants;
        }
      });
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const refetch = () => {
    fetchPlants();
  };

  return { plants, loading, error, refetch };
};

export const useFeaturedPlants = () => {
  const [featuredPlants, setFeaturedPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const { data, error } = await getFeaturedPlants();
        
        if (error) {
          setError(error?.message);
        } else {
          setFeaturedPlants(data || []);
          setError(null);
        }
      } catch (err) {
        setError(err?.message || 'Failed to fetch featured plants');
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return { featuredPlants, loading, error };
};

export const useSearchPlants = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchPlantsByTerm = async (searchTerm) => {
    if (!searchTerm?.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const { data, error } = await searchPlants(searchTerm?.trim());
      
      if (error) {
        setError(error?.message);
        setSearchResults([]);
      } else {
        setSearchResults(data || []);
      }
    } catch (err) {
      setError(err?.message || 'Search failed');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchResults([]);
    setError(null);
  };

  return { 
    searchResults, 
    loading, 
    error, 
    searchPlants: searchPlantsByTerm,
    clearSearch 
  };
};