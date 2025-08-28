import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ 
  items = [], 
  separator = 'ChevronRight',
  className = "",
  maxItems = 4,
  showHome = true 
}) => {
  const homeItem = {
    label: 'Home',
    path: '/marketplace-browse',
    icon: 'Home'
  };

  const allItems = showHome ? [homeItem, ...items] : items;
  
  // Handle truncation for mobile
  const getDisplayItems = () => {
    if (allItems?.length <= maxItems) {
      return allItems;
    }

    // Keep first item (home), last item (current), and truncate middle
    const first = allItems?.[0];
    const last = allItems?.[allItems?.length - 1];
    const middle = allItems?.slice(1, -1);
    
    if (middle?.length <= 1) {
      return allItems;
    }

    return [
      first,
      { label: '...', path: null, truncated: true },
      ...middle?.slice(-1),
      last
    ];
  };

  const displayItems = getDisplayItems();

  if (displayItems?.length <= 1) {
    return null;
  }

  return (
    <nav 
      aria-label="Breadcrumb" 
      className={`flex items-center space-x-1 text-sm ${className}`}
    >
      <ol className="flex items-center space-x-1">
        {displayItems?.map((item, index) => {
          const isLast = index === displayItems?.length - 1;
          const isTruncated = item?.truncated;
          
          return (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <Icon 
                  name={separator} 
                  size={16} 
                  className="mx-2 text-muted-foreground flex-shrink-0" 
                />
              )}
              {isTruncated ? (
                <span className="text-muted-foreground px-1">...</span>
              ) : isLast ? (
                <span 
                  className="font-medium text-foreground truncate max-w-[200px] sm:max-w-none"
                  aria-current="page"
                >
                  {item?.label}
                </span>
              ) : (
                <Link
                  to={item?.path}
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors duration-200 truncate max-w-[120px] sm:max-w-none"
                >
                  {item?.icon && index === 0 && (
                    <Icon name={item?.icon} size={14} className="flex-shrink-0" />
                  )}
                  <span className="truncate">{item?.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadcrumbTrail;