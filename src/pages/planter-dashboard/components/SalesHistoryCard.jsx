import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SalesHistoryCard = ({ transaction }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'cancelled':
        return 'bg-error/10 text-error border-error/20';
      case 'processing':
        return 'bg-primary/10 text-primary border-primary/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'cancelled':
        return 'XCircle';
      case 'processing':
        return 'Loader2';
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

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-organic transition-shadow duration-200">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={transaction?.plantImage}
            alt={transaction?.plantName}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-semibold text-foreground truncate">{transaction?.plantName}</h4>
              <p className="text-sm text-muted-foreground">Order #{transaction?.orderId}</p>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(transaction?.status)}`}>
              <div className="flex items-center gap-1">
                <Icon 
                  name={getStatusIcon(transaction?.status)} 
                  size={12} 
                  className={transaction?.status === 'processing' ? 'animate-spin' : ''} 
                />
                <span className="capitalize">{transaction?.status}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Buyer</p>
              <p className="text-sm font-medium text-foreground">{transaction?.buyerName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Quantity</p>
              <p className="text-sm font-medium text-foreground">{transaction?.quantity} plants</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="Calendar" size={14} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{formatDate(transaction?.date)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon name="DollarSign" size={16} className="text-success" />
              <span className="font-bold text-success text-lg">{formatPrice(transaction?.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesHistoryCard;