import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const QuickViewModal = ({ seedling, isOpen, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !seedling) return null;

  const images = seedling?.images || [seedling?.image];

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      await onAddToCart(seedling, quantity);
      onClose();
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
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="fixed inset-4 md:inset-8 lg:inset-16 bg-background border border-border rounded-lg shadow-organic-lg overflow-hidden animate-scale-in">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="font-heading font-semibold text-xl text-foreground">
              Quick View
            </h2>
            <Button variant="ghost" onClick={onClose} className="p-2">
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
              {/* Image Gallery */}
              <div className="space-y-4">
                <div className="aspect-square bg-muted rounded-lg overflow-hidden relative">
                  <Image
                    src={images?.[selectedImageIndex]}
                    alt={seedling?.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Availability Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${availability?.color} ${availability?.bgColor}`}>
                    {availability?.text}
                  </div>

                  {/* Discount Badge */}
                  {seedling?.originalPrice && seedling?.originalPrice > seedling?.price && (
                    <div className="absolute top-4 right-4 bg-error text-error-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {Math.round(((seedling?.originalPrice - seedling?.price) / seedling?.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>

                {/* Image Thumbnails */}
                {images?.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {images?.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                          selectedImageIndex === index 
                            ? 'border-primary' :'border-border hover:border-primary/50'
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${seedling?.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <h1 className="font-heading font-bold text-2xl text-foreground mb-2">
                    {seedling?.name}
                  </h1>
                  <p className="text-muted-foreground font-caption">
                    {seedling?.category}
                  </p>
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-3xl font-bold text-primary">
                      {formatPrice(seedling?.price)}
                    </span>
                    {seedling?.originalPrice && seedling?.originalPrice > seedling?.price && (
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(seedling?.originalPrice)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    per {seedling?.unit || 'plant'}
                  </p>
                </div>

                {/* Seller Info */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <h3 className="font-medium text-foreground mb-3">Seller Information</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {seedling?.seller?.name}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Icon name="Star" size={14} className="text-warning fill-current" />
                          <span>{seedling?.seller?.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{seedling?.seller?.reviewCount} reviews</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Icon name="MapPin" size={14} />
                          <span>{seedling?.seller?.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {seedling?.description && (
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Description</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {seedling?.description}
                    </p>
                  </div>
                )}

                {/* Care Instructions */}
                {seedling?.careInstructions && (
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Care Instructions</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Icon name="Sun" size={16} className="text-warning" />
                        <span className="text-muted-foreground">
                          {seedling?.careInstructions?.sunlight || 'Full sun'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon name="Droplets" size={16} className="text-blue-500" />
                        <span className="text-muted-foreground">
                          {seedling?.careInstructions?.water || 'Regular watering'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quantity & Add to Cart */}
                {seedling?.availableQuantity > 0 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">Quantity:</span>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuantityChange(-1)}
                          disabled={quantity <= 1}
                          className="h-10 w-10 p-0"
                        >
                          <Icon name="Minus" size={16} />
                        </Button>
                        <span className="w-12 text-center font-medium">
                          {quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuantityChange(1)}
                          disabled={quantity >= seedling?.availableQuantity}
                          className="h-10 w-10 p-0"
                        >
                          <Icon name="Plus" size={16} />
                        </Button>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      {seedling?.availableQuantity} plants available
                    </div>

                    <Button
                      variant="default"
                      size="lg"
                      fullWidth
                      onClick={handleAddToCart}
                      loading={isLoading}
                      iconName="ShoppingCart"
                      iconPosition="left"
                    >
                      Add to Cart - {formatPrice(seedling?.price * quantity)}
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="lg"
                    fullWidth
                    disabled
                    className="text-muted-foreground"
                  >
                    Out of Stock
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;