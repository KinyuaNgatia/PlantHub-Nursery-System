import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  const getFilterChips = () => {
    const chips = [];

    // Plant Types
    if (activeFilters?.plantTypes?.length > 0) {
      activeFilters?.plantTypes?.forEach(type => {
        chips?.push({
          id: `plantType-${type}`,
          label: type?.charAt(0)?.toUpperCase() + type?.slice(1),
          category: 'plantTypes',
          value: type
        });
      });
    }

    // Price Range
    if (activeFilters?.priceRange?.min || activeFilters?.priceRange?.max) {
      const min = activeFilters?.priceRange?.min || '0';
      const max = activeFilters?.priceRange?.max || '∞';
      chips?.push({
        id: 'priceRange',
        label: `$${min} - $${max}`,
        category: 'priceRange',
        value: null
      });
    }

    // Seller Rating
    if (activeFilters?.sellerRating?.length > 0) {
      activeFilters?.sellerRating?.forEach(rating => {
        chips?.push({
          id: `rating-${rating}`,
          label: `${rating}+ Stars`,
          category: 'sellerRating',
          value: rating
        });
      });
    }

    // Locations
    if (activeFilters?.locations?.length > 0) {
      activeFilters?.locations?.forEach(location => {
        chips?.push({
          id: `location-${location}`,
          label: location?.charAt(0)?.toUpperCase() + location?.slice(1),
          category: 'locations',
          value: location
        });
      });
    }

    // In Stock
    if (activeFilters?.inStock) {
      chips?.push({
        id: 'inStock',
        label: 'In Stock Only',
        category: 'inStock',
        value: null
      });
    }

    return chips;
  };

  const chips = getFilterChips();

  if (chips?.length === 0) {
    return null;
  }

  const handleRemoveChip = (chip) => {
    onRemoveFilter(chip?.category, chip?.value);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-4 bg-muted/50 border-b border-border">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon name="Filter" size={16} />
        <span>Active filters:</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {chips?.map(chip => (
          <div
            key={chip?.id}
            className="inline-flex items-center gap-1 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1 text-sm"
          >
            <span>{chip?.label}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleRemoveChip(chip)}
              className="h-4 w-4 p-0 hover:bg-primary/20 rounded-full ml-1"
            >
              <Icon name="X" size={12} />
            </Button>
          </div>
        ))}
        
        {chips?.length > 1 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear all
          </Button>
        )}
      </div>
    </div>
  );
};

export default FilterChips;