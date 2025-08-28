import React from 'react';

const NotificationBadge = ({ 
  count = 0, 
  variant = 'error', 
  size = 'default',
  className = '',
  showZero = false,
  maxCount = 99 
}) => {
  if (!showZero && (!count || count === 0)) {
    return null;
  }

  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return 'bg-success text-success-foreground';
      case 'warning':
        return 'bg-warning text-warning-foreground';
      case 'primary':
        return 'bg-primary text-primary-foreground';
      case 'secondary':
        return 'bg-secondary text-secondary-foreground';
      case 'error':
      default:
        return 'bg-error text-error-foreground';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-4 w-4 text-xs min-w-[16px]';
      case 'lg':
        return 'h-6 w-6 text-sm min-w-[24px]';
      case 'default':
      default:
        return 'h-5 w-5 text-xs min-w-[20px]';
    }
  };

  const displayCount = count > maxCount ? `${maxCount}+` : count?.toString();

  return (
    <span 
      className={`
        inline-flex items-center justify-center
        rounded-full font-medium
        animate-scale-in
        ${getVariantClasses()}
        ${getSizeClasses()}
        ${className}
      `}
      aria-label={`${count} notifications`}
    >
      {displayCount}
    </span>
  );
};

export default NotificationBadge;