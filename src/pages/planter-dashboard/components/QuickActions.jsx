import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const actions = [
    {
      title: 'Create New Listing',
      description: 'Add a new seedling to your inventory',
      icon: 'Plus',
      path: '/create-edit-listing',
      variant: 'default',
      color: 'primary'
    },
    {
      title: 'Manage Profile',
      description: 'Update your seller information',
      icon: 'User',
      path: '/user-profile-management',
      variant: 'outline',
      color: 'secondary'
    },
    {
      title: 'Browse Marketplace',
      description: 'Explore other sellers\' listings',
      icon: 'Store',
      path: '/marketplace-browse',
      variant: 'outline',
      color: 'accent'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {actions?.map((action, index) => (
          <Button
            key={index}
            asChild
            variant={action?.variant}
            className="h-auto p-4 flex-col items-start text-left"
          >
            <Link to={action?.path} className="w-full">
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${
                  action?.color === 'primary' ? 'bg-primary/10 text-primary' :
                  action?.color === 'secondary'? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'
                }`}>
                  <Button iconName={action?.icon} variant="ghost" size="sm" className="p-0 h-auto" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">{action?.title}</h4>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{action?.description}</p>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;