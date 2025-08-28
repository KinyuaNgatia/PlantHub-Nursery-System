import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortDropdown = ({ currentSort, onSortChange, className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant', icon: 'Target' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'ArrowDown' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'popular', label: 'Most Popular', icon: 'TrendingUp' }
  ];

  const currentOption = sortOptions?.find(option => option?.value === currentSort) || sortOptions?.[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 min-w-[160px] justify-between"
      >
        <div className="flex items-center gap-2">
          <Icon name={currentOption?.icon} size={16} />
          <span className="hidden sm:inline">{currentOption?.label}</span>
          <span className="sm:hidden">Sort</span>
        </div>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="ml-1"
        />
      </Button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-popover border border-border rounded-md shadow-organic-lg z-dropdown animate-slide-in">
          <div className="py-2">
            <div className="px-3 py-2 text-xs font-medium text-muted-foreground border-b border-border">
              Sort by
            </div>
            {sortOptions?.map(option => (
              <button
                key={option?.value}
                onClick={() => handleSortSelect(option?.value)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 text-sm text-left
                  hover:bg-muted transition-colors duration-200
                  ${currentSort === option?.value 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-popover-foreground'
                  }
                `}
              >
                <Icon 
                  name={option?.icon} 
                  size={16} 
                  className={currentSort === option?.value ? 'text-primary-foreground' : 'text-muted-foreground'}
                />
                <span>{option?.label}</span>
                {currentSort === option?.value && (
                  <Icon name="Check" size={16} className="ml-auto text-primary-foreground" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;