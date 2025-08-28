import React from 'react';
import Icon from '../../../components/AppIcon';

const AutoSaveIndicator = ({ status, lastSaved }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'saving':
        return {
          icon: 'Loader2',
          text: 'Saving...',
          className: 'text-warning',
          iconClassName: 'animate-spin'
        };
      case 'saved':
        return {
          icon: 'Check',
          text: 'Saved',
          className: 'text-success',
          iconClassName: ''
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          text: 'Save failed',
          className: 'text-error',
          iconClassName: ''
        };
      default:
        return null;
    }
  };

  const config = getStatusConfig();
  
  if (!config) return null;

  const formatLastSaved = (timestamp) => {
    if (!timestamp) return '';
    
    const now = new Date();
    const saved = new Date(timestamp);
    const diffInSeconds = Math.floor((now - saved) / 1000);
    
    if (diffInSeconds < 60) {
      return 'just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes}m ago`;
    } else {
      return saved?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  };

  return (
    <div className={`flex items-center gap-2 text-sm ${config?.className}`}>
      <Icon 
        name={config?.icon} 
        size={16} 
        className={config?.iconClassName} 
      />
      <span>{config?.text}</span>
      {status === 'saved' && lastSaved && (
        <span className="text-muted-foreground">
          • {formatLastSaved(lastSaved)}
        </span>
      )}
    </div>
  );
};

export default AutoSaveIndicator;