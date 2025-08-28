import React, { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecentlyViewedSection = ({ recentlyViewed, onItemClick }) => {
  const scrollRef = useRef(null);

  if (!recentlyViewed || recentlyViewed?.length === 0) {
    return null;
  }

  const scroll = (direction) => {
    if (scrollRef?.current) {
      const scrollAmount = 280; // Width of card + gap
      scrollRef?.current?.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  return (
    <div className="bg-background border-t border-border py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-lg text-foreground">
            Recently Viewed
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => scroll('left')}
              className="h-8 w-8 p-0"
            >
              <Icon name="ChevronLeft" size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => scroll('right')}
              className="h-8 w-8 p-0"
            >
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {recentlyViewed?.map(item => (
            <div
              key={item?.id}
              onClick={() => onItemClick(item)}
              className="flex-shrink-0 w-64 bg-card border border-border rounded-lg overflow-hidden cursor-pointer hover:shadow-organic-lg transition-all duration-200 group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item?.image}
                  alt={item?.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Quick View Button */}
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onItemClick(item);
                  }}
                >
                  <Icon name="Eye" size={14} />
                </Button>
              </div>

              <div className="p-3">
                <h3 className="font-medium text-foreground text-sm line-clamp-2 mb-1">
                  {item?.name}
                </h3>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-primary font-semibold text-sm">
                    {formatPrice(item?.price)}
                  </span>
                  <div className="flex items-center gap-1">
                    <Icon name="Star" size={12} className="text-warning fill-current" />
                    <span className="text-xs text-muted-foreground">
                      {item?.seller?.rating}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Icon name="User" size={10} />
                  <span className="truncate">{item?.seller?.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentlyViewedSection;