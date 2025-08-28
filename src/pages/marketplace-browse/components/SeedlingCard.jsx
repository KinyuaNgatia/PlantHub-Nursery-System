import React, { useState } from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SeedlingCard = ({ seedling, onAddToCart, onQuickView }) => {
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      await onAddToCart(seedling, quantity);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = Math.max(1, Math.min(seedling?.availableQuantity, quantity + delta));
    setQuantity(newQuantity);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const getAvailabilityStatus = () => {
    if (seedling?.availableQuantity === 0) {
      return { text: 'Out of Stock', color: 'text-error', bgColor: 'bg-error/10' };
    }
    if (seedling?.availableQuantity <= 5) {
      return { text: 'Low Stock', color: 'text-warning', bgColor: 'bg-warning/10' };
    }
    return { text: 'In Stock', color: 'text-success', bgColor: 'bg-success/10' };
  };

  const availability = getAvailabilityStatus();

  return (
    <div className="bg-card border border-border rounded-lg shadow-organic hover:shadow-organic-lg transition-all duration-300 group overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={seedling?.image}
          alt={seedling?.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Quick View Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onQuickView(seedling)}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Icon name="Eye" size={16} />
        </Button>

        {/* Availability Badge */}
        <div className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium ${availability?.color} ${availability?.bgColor}`}>
          {availability?.text}
        </div>

        {/* Discount Badge */}
        {seedling?.originalPrice && seedling?.originalPrice > seedling?.price && (
          <div className="absolute bottom-2 left-2 bg-error text-error-foreground px-2 py-1 rounded-full text-xs font-medium">
            {Math.round(((seedling?.originalPrice - seedling?.price) / seedling?.originalPrice) * 100)}% OFF
          </div>
        )}
      </div>
      {/* Content */}
      <div className="p-4">
        {/* Plant Name & Category */}
        <div className="mb-2">
          <h3 className="font-heading font-semibold text-foreground line-clamp-2 mb-1">
            {seedling?.name}
          </h3>
          <p className="text-sm text-muted-foreground font-caption">
            {seedling?.category}
          </p>
        </div>

        {/* Seller Info */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={12} color="white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {seedling?.seller?.name}
            </p>
            <div className="flex items-center gap-1">
              <Icon name="Star" size={12} className="text-warning fill-current" />
              <span className="text-xs text-muted-foreground">
                {seedling?.seller?.rating} ({seedling?.seller?.reviewCount})
              </span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              {formatPrice(seedling?.price)}
            </span>
            {seedling?.originalPrice && seedling?.originalPrice > seedling?.price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(seedling?.originalPrice)}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            per {seedling?.unit || 'plant'}
          </p>
        </div>

        {/* Quantity Selector & Add to Cart */}
        {seedling?.availableQuantity > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Quantity:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="h-8 w-8 p-0"
                >
                  <Icon name="Minus" size={14} />
                </Button>
                <span className="w-8 text-center text-sm font-medium">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= seedling?.availableQuantity}
                  className="h-8 w-8 p-0"
                >
                  <Icon name="Plus" size={14} />
                </Button>
              </div>
            </div>

            <Button
              variant="default"
              fullWidth
              onClick={handleAddToCart}
              loading={isLoading}
              iconName="ShoppingCart"
              iconPosition="left"
              disabled={seedling?.availableQuantity === 0}
            >
              Add to Cart
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            fullWidth
            disabled
            className="text-muted-foreground"
          >
            Out of Stock
          </Button>
        )}

        {/* Additional Info */}
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Icon name="MapPin" size={12} />
              <span>{seedling?.seller?.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon name="Package" size={12} />
              <span>{seedling?.availableQuantity} available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeedlingCard;