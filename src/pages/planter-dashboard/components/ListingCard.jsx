import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ListingCard = ({ listing, onEdit, onDelete, onView }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'rejected':
        return 'bg-error/10 text-error border-error/20';
      case 'sold':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'rejected':
        return 'XCircle';
      case 'sold':
        return 'ShoppingCart';
      default:
        return 'Circle';
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-organic transition-shadow duration-200">
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden">
          <Image
            src={listing?.image}
            alt={listing?.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(listing?.status)}`}>
          <div className="flex items-center gap-1">
            <Icon name={getStatusIcon(listing?.status)} size={12} />
            <span className="capitalize">{listing?.status}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground text-lg leading-tight">{listing?.name}</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView(listing)}
            className="ml-2 flex-shrink-0"
          >
            <Icon name="Eye" size={16} />
          </Button>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Package" size={14} />
            <span>{listing?.quantity} available</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span>Listed {listing?.listedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="DollarSign" size={14} className="text-success" />
            <span className="font-semibold text-success text-lg">{formatPrice(listing?.price)}</span>
            <span className="text-xs text-muted-foreground">per plant</span>
          </div>
        </div>

        {listing?.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {listing?.description}
          </p>
        )}

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(listing)}
            iconName="Edit"
            iconPosition="left"
            className="flex-1"
          >
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(listing)}
            iconName="Trash2"
            iconPosition="left"
            className="flex-1"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;