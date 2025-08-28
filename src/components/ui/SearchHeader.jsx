import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const SearchHeader = ({ 
  onSearch, 
  placeholder = "Search plants, seeds, and nursery supplies...",
  initialQuery = "",
  suggestions = [],
  isLoading = false,
  className = ""
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef?.current && !containerRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
        setIsExpanded(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query?.length > 0 && suggestions?.length > 0) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [query, suggestions]);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    setSelectedIndex(-1);
    
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleInputFocus = () => {
    setIsExpanded(true);
    if (query?.length > 0 && suggestions?.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (selectedIndex >= 0 && suggestions?.[selectedIndex]) {
      const selectedSuggestion = suggestions?.[selectedIndex];
      setQuery(selectedSuggestion?.label || selectedSuggestion);
      if (onSearch) {
        onSearch(selectedSuggestion?.value || selectedSuggestion);
      }
    } else if (onSearch) {
      onSearch(query);
    }
    setShowSuggestions(false);
    setIsExpanded(false);
    inputRef?.current?.blur();
  };

  const handleSuggestionClick = (suggestion) => {
    const value = suggestion?.value || suggestion;
    const label = suggestion?.label || suggestion;
    setQuery(label);
    if (onSearch) {
      onSearch(value);
    }
    setShowSuggestions(false);
    setIsExpanded(false);
    inputRef?.current?.blur();
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    switch (e?.key) {
      case 'ArrowDown':
        e?.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions?.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e?.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef?.current?.blur();
        break;
      case 'Enter':
        e?.preventDefault();
        handleSubmit(e);
        break;
    }
  };

  const clearSearch = () => {
    setQuery('');
    setShowSuggestions(false);
    setSelectedIndex(-1);
    if (onSearch) {
      onSearch('');
    }
    inputRef?.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          relative flex items-center bg-input border border-border rounded-md
          transition-all duration-200 ease-organic
          ${isExpanded ? 'ring-2 ring-ring shadow-organic' : 'hover:border-primary/50'}
          ${isExpanded ? 'md:w-96' : 'md:w-80'}
        `}>
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 text-muted-foreground pointer-events-none" 
          />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={`
              w-full pl-10 pr-20 py-3 bg-transparent text-foreground placeholder-muted-foreground
              focus:outline-none text-sm
              ${isExpanded ? 'md:text-base' : ''}
            `}
            aria-label="Search marketplace"
            aria-expanded={showSuggestions}
            aria-haspopup="listbox"
            role="combobox"
          />

          <div className="absolute right-2 flex items-center gap-1">
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearSearch}
                className="h-7 w-7 p-0 hover:bg-muted"
                aria-label="Clear search"
              >
                <Icon name="X" size={14} />
              </Button>
            )}
            
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              disabled={isLoading}
              className="h-7 w-7 p-0 hover:bg-primary hover:text-primary-foreground"
              aria-label="Search"
            >
              {isLoading ? (
                <Icon name="Loader2" size={14} className="animate-spin" />
              ) : (
                <Icon name="Search" size={14} />
              )}
            </Button>
          </div>
        </div>

        {/* Search Suggestions */}
        {showSuggestions && suggestions?.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-md shadow-organic-lg z-dropdown animate-slide-in max-h-80 overflow-y-auto">
            <ul role="listbox" className="py-2">
              {suggestions?.map((suggestion, index) => {
                const label = suggestion?.label || suggestion;
                const description = suggestion?.description;
                
                return (
                  <li
                    key={index}
                    role="option"
                    aria-selected={selectedIndex === index}
                    className={`
                      px-4 py-3 cursor-pointer transition-colors duration-200
                      ${selectedIndex === index 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-muted text-popover-foreground'
                      }
                    `}
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="flex items-center gap-3">
                      <Icon 
                        name="Search" 
                        size={16} 
                        className={selectedIndex === index ? 'text-primary-foreground' : 'text-muted-foreground'} 
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{label}</div>
                        {description && (
                          <div className={`text-xs truncate mt-1 ${
                            selectedIndex === index ? 'text-primary-foreground/80' : 'text-muted-foreground'
                          }`}>
                            {description}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchHeader;