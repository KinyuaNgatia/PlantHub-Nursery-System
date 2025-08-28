import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  onClose, 
  isOpen, 
  isMobile = false 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const plantTypes = [
    { id: 'vegetables', label: 'Vegetables', count: 45 },
    { id: 'flowers', label: 'Flowers', count: 32 },
    { id: 'herbs', label: 'Herbs', count: 28 },
    { id: 'fruits', label: 'Fruits', count: 23 },
    { id: 'succulents', label: 'Succulents', count: 19 },
    { id: 'trees', label: 'Trees', count: 15 },
    { id: 'shrubs', label: 'Shrubs', count: 12 }
  ];

  const sellerRatings = [
    { id: '4.5', label: '4.5+ Stars', count: 89 },
    { id: '4.0', label: '4.0+ Stars', count: 156 },
    { id: '3.5', label: '3.5+ Stars', count: 203 },
    { id: '3.0', label: '3.0+ Stars', count: 234 }
  ];

  const locations = [
    { id: 'california', label: 'California', count: 67 },
    { id: 'texas', label: 'Texas', count: 45 },
    { id: 'florida', label: 'Florida', count: 38 },
    { id: 'newyork', label: 'New York', count: 29 },
    { id: 'oregon', label: 'Oregon', count: 23 }
  ];

  const handleFilterChange = (category, value, checked) => {
    setLocalFilters(prev => ({
      ...prev,
      [category]: checked 
        ? [...(prev?.[category] || []), value]
        : (prev?.[category] || [])?.filter(item => item !== value)
    }));
  };

  const handlePriceChange = (field, value) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev?.priceRange,
        [field]: value
      }
    }));
  };

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    if (isMobile) {
      onClose();
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      plantTypes: [],
      priceRange: { min: '', max: '' },
      sellerRating: [],
      locations: [],
      inStock: false
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    count += localFilters?.plantTypes?.length || 0;
    count += localFilters?.sellerRating?.length || 0;
    count += localFilters?.locations?.length || 0;
    if (localFilters?.priceRange?.min || localFilters?.priceRange?.max) count += 1;
    if (localFilters?.inStock) count += 1;
    return count;
  };

  const FilterSection = ({ title, children, defaultOpen = true }) => {
    const [isExpanded, setIsExpanded] = useState(defaultOpen);

    return (
      <div className="border-b border-border pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between p-0 h-auto font-medium text-foreground hover:bg-transparent"
        >
          {title}
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
          />
        </Button>
        {isExpanded && (
          <div className="mt-3 space-y-2">
            {children}
          </div>
        )}
      </div>
    );
  };

  const panelContent = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-lg text-foreground">
          Filters
        </h3>
        <div className="flex items-center gap-2">
          {getActiveFilterCount() > 0 && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {getActiveFilterCount()}
            </span>
          )}
          {isMobile && (
            <Button variant="ghost" onClick={onClose} className="p-1">
              <Icon name="X" size={20} />
            </Button>
          )}
        </div>
      </div>

      {/* Plant Types */}
      <FilterSection title="Plant Type">
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {plantTypes?.map(type => (
            <div key={type?.id} className="flex items-center justify-between">
              <Checkbox
                label={type?.label}
                checked={localFilters?.plantTypes?.includes(type?.id) || false}
                onChange={(e) => handleFilterChange('plantTypes', type?.id, e?.target?.checked)}
              />
              <span className="text-xs text-muted-foreground">
                ({type?.count})
              </span>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              placeholder="Min ($)"
              value={localFilters?.priceRange?.min || ''}
              onChange={(e) => handlePriceChange('min', e?.target?.value)}
              className="text-sm"
            />
            <Input
              type="number"
              placeholder="Max ($)"
              value={localFilters?.priceRange?.max || ''}
              onChange={(e) => handlePriceChange('max', e?.target?.value)}
              className="text-sm"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Icon name="Info" size={12} />
            <span>Price per plant/unit</span>
          </div>
        </div>
      </FilterSection>

      {/* Seller Rating */}
      <FilterSection title="Seller Rating">
        <div className="space-y-2">
          {sellerRatings?.map(rating => (
            <div key={rating?.id} className="flex items-center justify-between">
              <Checkbox
                label={
                  <div className="flex items-center gap-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span>{rating?.label}</span>
                  </div>
                }
                checked={localFilters?.sellerRating?.includes(rating?.id) || false}
                onChange={(e) => handleFilterChange('sellerRating', rating?.id, e?.target?.checked)}
              />
              <span className="text-xs text-muted-foreground">
                ({rating?.count})
              </span>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Location */}
      <FilterSection title="Location">
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {locations?.map(location => (
            <div key={location?.id} className="flex items-center justify-between">
              <Checkbox
                label={location?.label}
                checked={localFilters?.locations?.includes(location?.id) || false}
                onChange={(e) => handleFilterChange('locations', location?.id, e?.target?.checked)}
              />
              <span className="text-xs text-muted-foreground">
                ({location?.count})
              </span>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability">
        <Checkbox
          label="In Stock Only"
          checked={localFilters?.inStock || false}
          onChange={(e) => handleFilterChange('inStock', null, e?.target?.checked)}
        />
      </FilterSection>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={handleClearFilters}
          className="flex-1"
        >
          Clear All
        </Button>
        <Button
          variant="default"
          onClick={handleApplyFilters}
          className="flex-1"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {/* Mobile Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border rounded-t-lg max-h-[80vh] overflow-hidden animate-slide-in">
              <div className="p-4 overflow-y-auto max-h-[calc(80vh-80px)]">
                {panelContent}
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className={`bg-background border border-border rounded-lg p-4 h-fit sticky top-24 ${isOpen ? 'block' : 'hidden'} lg:block`}>
      {panelContent}
    </div>
  );
};

export default FilterPanel;