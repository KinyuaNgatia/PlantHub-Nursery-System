import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchHeader from '../../components/ui/SearchHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import SeedlingCard from './components/SeedlingCard';
import FilterPanel from './components/FilterPanel';
import FilterChips from './components/FilterChips';
import SortDropdown from './components/SortDropdown';
import QuickViewModal from './components/QuickViewModal';
import RecentlyViewedSection from './components/RecentlyViewedSection';
import SkeletonCard from './components/SkeletonCard';

const MarketplaceBrowse = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [seedlings, setSeedlings] = useState([]);
  const [filteredSeedlings, setFilteredSeedlings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [selectedSeedling, setSelectedSeedling] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [currentSort, setCurrentSort] = useState('relevance');
  const [filters, setFilters] = useState({
    plantTypes: [],
    priceRange: { min: '', max: '' },
    sellerRating: [],
    locations: [],
    inStock: false
  });

  // Mock data
  const mockSeedlings = [
    {
      id: 1,
      name: "Organic Tomato Seedlings - Cherry Variety",
      category: "Vegetables",
      price: 3.99,
      originalPrice: 4.99,
      unit: "plant",
      availableQuantity: 25,
      image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400",
      images: [
        "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400",
        "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400"
      ],
      description: `Premium organic cherry tomato seedlings grown in nutrient-rich soil. These hardy plants produce sweet, bite-sized tomatoes perfect for salads and snacking. Each plant yields approximately 2-3 pounds of fruit throughout the growing season.`,
      careInstructions: {
        sunlight: "Full sun (6-8 hours)",
        water: "Regular watering, keep soil moist"
      },
      seller: {
        id: 1,
        name: "Green Thumb Gardens",
        rating: 4.8,
        reviewCount: 156,
        location: "California"
      },
      createdAt: new Date('2025-01-15'),
      isApproved: true
    },
    {
      id: 2,
      name: "Lavender Herb Seedlings",
      category: "Herbs",
      price: 5.49,
      unit: "plant",
      availableQuantity: 18,
      image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400",
      images: [
        "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400"
      ],
      description: `Fragrant English lavender seedlings perfect for gardens, containers, or herb collections. Known for their calming scent and beautiful purple flowers. Excellent for culinary use, aromatherapy, and attracting beneficial pollinators.`,
      careInstructions: {
        sunlight: "Full sun",
        water: "Low water, drought tolerant"
      },
      seller: {
        id: 2,
        name: "Herb Haven Nursery",
        rating: 4.9,
        reviewCount: 89,
        location: "Oregon"
      },
      createdAt: new Date('2025-01-20'),
      isApproved: true
    },
    {
      id: 3,
      name: "Sunflower Seedlings - Giant Variety",
      category: "Flowers",
      price: 2.99,
      unit: "plant",
      availableQuantity: 0,
      image: "https://images.unsplash.com/photo-1597848212624-e6ec2d17d05a?w=400",
      images: [
        "https://images.unsplash.com/photo-1597848212624-e6ec2d17d05a?w=400"
      ],
      description: `Mammoth sunflower seedlings that can grow up to 12 feet tall with flower heads reaching 12+ inches across. Perfect for creating natural privacy screens and attracting birds to your garden.`,
      careInstructions: {
        sunlight: "Full sun",
        water: "Regular watering"
      },
      seller: {
        id: 3,
        name: "Sunny Side Farms",
        rating: 4.6,
        reviewCount: 203,
        location: "Texas"
      },
      createdAt: new Date('2025-01-18'),
      isApproved: true
    },
    {
      id: 4,
      name: "Basil Seedlings - Sweet Genovese",
      category: "Herbs",
      price: 3.49,
      unit: "plant",
      availableQuantity: 32,
      image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400",
      images: [
        "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400"
      ],
      description: `Classic Italian sweet basil seedlings perfect for pesto, pasta dishes, and Mediterranean cooking. These aromatic plants are easy to grow and provide continuous harvest throughout the season.`,
      careInstructions: {
        sunlight: "Full sun to partial shade",
        water: "Keep soil consistently moist"
      },
      seller: {
        id: 2,
        name: "Herb Haven Nursery",
        rating: 4.9,
        reviewCount: 89,
        location: "Oregon"
      },
      createdAt: new Date('2025-01-22'),
      isApproved: true
    },
    {
      id: 5,
      name: "Pepper Seedlings - Bell Pepper Mix",
      category: "Vegetables",
      price: 4.29,
      unit: "plant",
      availableQuantity: 15,
      image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400",
      images: [
        "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400"
      ],
      description: `Colorful bell pepper seedlings in a mix of red, yellow, and green varieties. These productive plants yield sweet, crisp peppers perfect for cooking, salads, and stuffing.`,
      careInstructions: {
        sunlight: "Full sun",
        water: "Regular watering, avoid overwatering"
      },
      seller: {
        id: 1,
        name: "Green Thumb Gardens",
        rating: 4.8,
        reviewCount: 156,
        location: "California"
      },
      createdAt: new Date('2025-01-19'),
      isApproved: true
    },
    {
      id: 6,
      name: "Marigold Seedlings - French Variety",
      category: "Flowers",
      price: 2.49,
      originalPrice: 2.99,
      unit: "plant",
      availableQuantity: 28,
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400",
      images: [
        "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400"
      ],
      description: `Vibrant French marigold seedlings that bloom continuously from spring to frost. These compact plants are excellent for borders, containers, and companion planting to deter garden pests.`,
      careInstructions: {
        sunlight: "Full sun",
        water: "Moderate watering"
      },
      seller: {
        id: 4,
        name: "Bloom & Grow Co.",
        rating: 4.7,
        reviewCount: 124,
        location: "Florida"
      },
      createdAt: new Date('2025-01-21'),
      isApproved: true
    },
    {
      id: 7,
      name: "Strawberry Seedlings - Everbearing",
      category: "Fruits",
      price: 6.99,
      unit: "plant",
      availableQuantity: 12,
      image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400",
      images: [
        "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400"
      ],
      description: `Everbearing strawberry plants that produce sweet, juicy berries from spring through fall. Perfect for containers, raised beds, or traditional garden rows. Each plant produces runners for natural propagation.`,
      careInstructions: {
        sunlight: "Full sun to partial shade",
        water: "Consistent moisture, good drainage"
      },
      seller: {
        id: 5,
        name: "Berry Best Nursery",
        rating: 4.9,
        reviewCount: 67,
        location: "New York"
      },
      createdAt: new Date('2025-01-16'),
      isApproved: true
    },
    {
      id: 8,
      name: "Succulent Mix - Assorted Varieties",
      category: "Succulents",
      price: 8.99,
      unit: "set of 3",
      availableQuantity: 22,
      image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400",
      images: [
        "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400"
      ],
      description: `Beautiful assortment of three different succulent varieties in 2-inch pots. Perfect for indoor decoration, office spaces, or small gardens. Low maintenance and drought tolerant.`,
      careInstructions: {
        sunlight: "Bright indirect light",
        water: "Water sparingly, allow soil to dry"
      },
      seller: {
        id: 6,
        name: "Desert Dreams Nursery",
        rating: 4.8,
        reviewCount: 98,
        location: "Arizona"
      },
      createdAt: new Date('2025-01-17'),
      isApproved: true
    }
  ];

  const mockSearchSuggestions = [
    { label: "Tomato seedlings", value: "tomato", description: "Organic varieties available" },
    { label: "Herb plants", value: "herbs", description: "Basil, lavender, rosemary" },
    { label: "Flower seedlings", value: "flowers", description: "Colorful garden varieties" },
    { label: "Vegetable plants", value: "vegetables", description: "Fresh garden vegetables" },
    { label: "Succulent collection", value: "succulents", description: "Low maintenance plants" }
  ];

  const mockRecentlyViewed = [
    mockSeedlings?.[0],
    mockSeedlings?.[2],
    mockSeedlings?.[4]
  ];

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSeedlings(mockSeedlings);
      setFilteredSeedlings(mockSeedlings);
      setRecentlyViewed(mockRecentlyViewed);
      setIsLoading(false);
    };

    initializeData();
  }, []);

  // Handle responsive design
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle search
  const handleSearch = useCallback(async (query) => {
    setSearchQuery(query);
    setIsSearchLoading(true);

    // Simulate search suggestions
    if (query?.length > 0) {
      let filtered = mockSearchSuggestions?.filter(suggestion =>
        suggestion?.label?.toLowerCase()?.includes(query?.toLowerCase())
      );
      setSearchSuggestions(filtered);
    } else {
      setSearchSuggestions([]);
    }

    // Filter seedlings based on search
    let filtered = mockSeedlings?.filter(seedling =>
      seedling?.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
      seedling?.category?.toLowerCase()?.includes(query?.toLowerCase()) ||
      seedling?.seller?.name?.toLowerCase()?.includes(query?.toLowerCase())
    );

    setFilteredSeedlings(filtered);
    setIsSearchLoading(false);
  }, []);

  // Handle filters
  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
    
    let filtered = [...seedlings];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(seedling =>
        seedling?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        seedling?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        seedling?.seller?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply plant type filter
    if (newFilters?.plantTypes?.length > 0) {
      filtered = filtered?.filter(seedling =>
        newFilters?.plantTypes?.includes(seedling?.category?.toLowerCase())
      );
    }

    // Apply price range filter
    if (newFilters?.priceRange?.min || newFilters?.priceRange?.max) {
      const min = parseFloat(newFilters?.priceRange?.min) || 0;
      const max = parseFloat(newFilters?.priceRange?.max) || Infinity;
      filtered = filtered?.filter(seedling =>
        seedling?.price >= min && seedling?.price <= max
      );
    }

    // Apply seller rating filter
    if (newFilters?.sellerRating?.length > 0) {
      const minRating = Math.min(...newFilters?.sellerRating?.map(r => parseFloat(r)));
      filtered = filtered?.filter(seedling =>
        seedling?.seller?.rating >= minRating
      );
    }

    // Apply location filter
    if (newFilters?.locations?.length > 0) {
      filtered = filtered?.filter(seedling =>
        newFilters?.locations?.includes(seedling?.seller?.location?.toLowerCase())
      );
    }

    // Apply in stock filter
    if (newFilters?.inStock) {
      filtered = filtered?.filter(seedling => seedling?.availableQuantity > 0);
    }

    setFilteredSeedlings(filtered);
  }, [seedlings, searchQuery]);

  // Handle sorting
  const handleSortChange = useCallback((sortValue) => {
    setCurrentSort(sortValue);
    
    let sorted = [...filteredSeedlings];
    
    switch (sortValue) {
      case 'price-low':
        sorted?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        sorted?.sort((a, b) => b?.price - a?.price);
        break;
      case 'newest':
        sorted?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'rating':
        sorted?.sort((a, b) => b?.seller?.rating - a?.seller?.rating);
        break;
      case 'popular':
        sorted?.sort((a, b) => b?.seller?.reviewCount - a?.seller?.reviewCount);
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }
    
    setFilteredSeedlings(sorted);
  }, [filteredSeedlings]);

  // Handle filter removal
  const handleRemoveFilter = (category, value) => {
    const newFilters = { ...filters };
    
    if (category === 'priceRange') {
      newFilters.priceRange = { min: '', max: '' };
    } else if (category === 'inStock') {
      newFilters.inStock = false;
    } else if (newFilters?.[category]) {
      newFilters[category] = newFilters?.[category]?.filter(item => item !== value);
    }
    
    handleFiltersChange(newFilters);
  };

  // Handle clear all filters
  const handleClearAllFilters = () => {
    const clearedFilters = {
      plantTypes: [],
      priceRange: { min: '', max: '' },
      sellerRating: [],
      locations: [],
      inStock: false
    };
    handleFiltersChange(clearedFilters);
  };

  // Handle add to cart
  const handleAddToCart = async (seedling, quantity) => {
    const existingItem = cartItems?.find(item => item?.id === seedling?.id);
    
    if (existingItem) {
      setCartItems(prev => prev?.map(item =>
        item?.id === seedling?.id
          ? { ...item, quantity: item?.quantity + quantity }
          : item
      ));
    } else {
      setCartItems(prev => [...prev, { ...seedling, quantity }]);
    }

    // Show success message (you can implement toast notifications here)
    console.log(`Added ${quantity} ${seedling?.name} to cart`);
  };

  // Handle quick view
  const handleQuickView = (seedling) => {
    setSelectedSeedling(seedling);
    setIsQuickViewOpen(true);
    
    // Add to recently viewed
    setRecentlyViewed(prev => {
      let filtered = prev?.filter(item => item?.id !== seedling?.id);
      return [seedling, ...filtered]?.slice(0, 6);
    });
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
    // Clear user-specific data
    setCartItems([]);
    setRecentlyViewed([]);
  };

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Marketplace', path: '/marketplace-browse' }
  ];

  // Get cart count
  const cartCount = cartItems?.reduce((total, item) => total + item?.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <RoleBasedNavigation
        user={user}
        notificationCounts={{ '/marketplace-browse': cartCount }}
        onLogout={handleLogout}
      />
      {/* Main Content */}
      <main className="pt-20">
        {/* Header Section */}
        <div className="bg-background border-b border-border sticky top-20 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4">
            {/* Breadcrumb */}
            <div className="mb-4">
              <BreadcrumbTrail items={breadcrumbItems} />
            </div>

            {/* Search and Actions */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex-1">
                <SearchHeader
                  onSearch={handleSearch}
                  placeholder="Search plants, seeds, and nursery supplies..."
                  initialQuery={searchQuery}
                  suggestions={searchSuggestions}
                  isLoading={isSearchLoading}
                />
              </div>

              <div className="flex items-center gap-3">
                {/* Filter Toggle (Mobile) */}
                <Button
                  variant="outline"
                  onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
                  className="lg:hidden"
                  iconName="Filter"
                  iconPosition="left"
                >
                  Filters
                </Button>

                {/* Sort Dropdown */}
                <SortDropdown
                  currentSort={currentSort}
                  onSortChange={handleSortChange}
                />

                {/* Cart Button */}
                <Button
                  variant="outline"
                  className="relative"
                  iconName="ShoppingCart"
                  iconPosition="left"
                >
                  <span className="hidden sm:inline">Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-error text-error-foreground text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          <FilterChips
            activeFilters={filters}
            onRemoveFilter={handleRemoveFilter}
            onClearAll={handleClearAllFilters}
          />
        </div>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex gap-6">
            {/* Filter Panel (Desktop) */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <FilterPanel
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClose={() => setIsFilterPanelOpen(false)}
                isOpen={true}
                isMobile={false}
              />
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="font-heading font-bold text-2xl text-foreground mb-1">
                    Plant Marketplace
                  </h1>
                  <p className="text-muted-foreground">
                    {isLoading ? 'Loading...' : `${filteredSeedlings?.length} plants available`}
                  </p>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {isLoading ? (
                  // Loading skeletons
                  (Array.from({ length: 8 })?.map((_, index) => (
                    <SkeletonCard key={index} />
                  )))
                ) : filteredSeedlings?.length > 0 ? (
                  // Actual products
                  (filteredSeedlings?.map(seedling => (
                    <SeedlingCard
                      key={seedling?.id}
                      seedling={seedling}
                      onAddToCart={handleAddToCart}
                      onQuickView={handleQuickView}
                    />
                  )))
                ) : (
                  // No results
                  (<div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
                    <Icon name="Search" size={48} className="text-muted-foreground mb-4" />
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                      No plants found
                    </h3>
                    <p className="text-muted-foreground mb-4 max-w-md">
                      We couldn't find any plants matching your search criteria. Try adjusting your filters or search terms.
                    </p>
                    <Button
                      variant="outline"
                      onClick={handleClearAllFilters}
                      iconName="RotateCcw"
                      iconPosition="left"
                    >
                      Clear Filters
                    </Button>
                  </div>)
                )}
              </div>

              {/* Load More */}
              {!isLoading && filteredSeedlings?.length > 0 && hasMore && (
                <div className="flex justify-center mt-8">
                  <Button
                    variant="outline"
                    onClick={() => {
                      // Implement load more functionality
                      setCurrentPage(prev => prev + 1);
                    }}
                    iconName="ChevronDown"
                    iconPosition="right"
                  >
                    Load More Plants
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recently Viewed Section */}
        <RecentlyViewedSection
          recentlyViewed={recentlyViewed}
          onItemClick={handleQuickView}
        />
      </main>
      {/* Mobile Filter Panel */}
      <FilterPanel
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClose={() => setIsFilterPanelOpen(false)}
        isOpen={isFilterPanelOpen}
        isMobile={true}
      />
      {/* Quick View Modal */}
      <QuickViewModal
        seedling={selectedSeedling}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default MarketplaceBrowse;