import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'listing_approved',
      message: 'Your listing "Tomato Seedlings" has been approved',
      timestamp: '2 hours ago',
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      id: 2,
      type: 'sale_completed',
      message: 'Sale completed for "Basil Plants" - $45.00',
      timestamp: '5 hours ago',
      icon: 'DollarSign',
      color: 'success'
    },
    {
      id: 3,
      type: 'listing_pending',
      message: 'New listing "Pepper Seedlings" is pending approval',
      timestamp: '1 day ago',
      icon: 'Clock',
      color: 'warning'
    },
    {
      id: 4,
      type: 'profile_updated',
      message: 'Profile information updated successfully',
      timestamp: '2 days ago',
      icon: 'User',
      color: 'primary'
    },
    {
      id: 5,
      type: 'listing_rejected',
      message: 'Listing "Cucumber Seeds" needs revision',
      timestamp: '3 days ago',
      icon: 'XCircle',
      color: 'error'
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'success':
        return 'bg-success/10 text-success';
      case 'warning':
        return 'bg-warning/10 text-warning';
      case 'error':
        return 'bg-error/10 text-error';
      case 'primary':
        return 'bg-primary/10 text-primary';
      default:
        return 'bg-muted/10 text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Icon name="Activity" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start gap-3">
            <div className={`p-2 rounded-full ${getColorClasses(activity?.color)} flex-shrink-0`}>
              <Icon name={activity?.icon} size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground leading-relaxed">{activity?.message}</p>
              <p className="text-xs text-muted-foreground mt-1">{activity?.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <button className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200">
          View all activity →
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;