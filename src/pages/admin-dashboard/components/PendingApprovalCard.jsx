import React from 'react';

import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PendingApprovalCard = ({ listing, onApprove, onReject, onViewDetails }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-organic transition-shadow duration-200">
      <div className="flex gap-4">
        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
          <Image 
            src={listing?.image} 
            alt={listing?.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-foreground truncate">{listing?.name}</h3>
              <p className="text-sm text-muted-foreground">{listing?.category}</p>
            </div>
            <span className="bg-warning text-warning-foreground px-2 py-1 rounded text-xs font-medium">
              Pending
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
            <div>
              <span className="text-muted-foreground">Price:</span>
              <span className="ml-1 font-medium text-foreground">{formatPrice(listing?.price)}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Quantity:</span>
              <span className="ml-1 font-medium text-foreground">{listing?.quantity}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Seller:</span>
              <span className="ml-1 font-medium text-foreground">{listing?.seller}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Submitted:</span>
              <span className="ml-1 font-medium text-foreground">{formatDate(listing?.submittedAt)}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="success" 
              size="sm" 
              onClick={() => onApprove(listing?.id)}
              iconName="Check"
              iconPosition="left"
            >
              Approve
            </Button>
            <Button 
              variant="destructive" 
              size="sm" 
              onClick={() => onReject(listing?.id)}
              iconName="X"
              iconPosition="left"
            >
              Reject
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onViewDetails(listing?.id)}
              iconName="Eye"
              iconPosition="left"
            >
              Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingApprovalCard;