import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-organic overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-square bg-muted"></div>

      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-3/4"></div>
          <div className="h-3 bg-muted rounded w-1/2"></div>
        </div>

        {/* Seller Info */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-muted rounded-full"></div>
          <div className="flex-1 space-y-1">
            <div className="h-3 bg-muted rounded w-2/3"></div>
            <div className="h-2 bg-muted rounded w-1/2"></div>
          </div>
        </div>

        {/* Price */}
        <div className="space-y-1">
          <div className="h-5 bg-muted rounded w-1/3"></div>
          <div className="h-2 bg-muted rounded w-1/4"></div>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center justify-between">
          <div className="h-3 bg-muted rounded w-1/4"></div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-muted rounded"></div>
            <div className="h-3 bg-muted rounded w-4"></div>
            <div className="h-8 w-8 bg-muted rounded"></div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className="h-10 bg-muted rounded"></div>

        {/* Additional Info */}
        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="h-2 bg-muted rounded w-1/3"></div>
            <div className="h-2 bg-muted rounded w-1/4"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;