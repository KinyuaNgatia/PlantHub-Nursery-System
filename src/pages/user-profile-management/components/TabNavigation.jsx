import React from 'react';
import Icon from '../../../components/AppIcon';

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'personal',
      label: 'Personal Info',
      icon: 'User',
      description: 'Basic information and privacy settings'
    },
    {
      id: 'business',
      label: 'Business Details',
      icon: 'Building2',
      description: 'Nursery information and verification'
    },
    {
      id: 'payment',
      label: 'Payment Settings',
      icon: 'CreditCard',
      description: 'Banking and payment preferences'
    },
    {
      id: 'preferences',
      label: 'Preferences',
      icon: 'Settings',
      description: 'Notifications and marketplace settings'
    }
  ];

  return (
    <>
      {/* Desktop Tab Navigation */}
      <div className="hidden lg:block w-64 bg-card border border-border rounded-lg p-4 h-fit sticky top-24">
        <h2 className="text-lg font-semibold text-foreground mb-4">Profile Settings</h2>
        <nav className="space-y-2">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`w-full text-left p-3 rounded-md transition-all duration-200 ease-organic ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground shadow-organic'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon 
                  name={tab?.icon} 
                  size={18} 
                  className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-muted-foreground'} 
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{tab?.label}</div>
                  <div className={`text-xs truncate mt-1 ${
                    activeTab === tab?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}>
                    {tab?.description}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </nav>
      </div>
      {/* Mobile Tab Navigation */}
      <div className="lg:hidden bg-card border border-border rounded-lg mb-6">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-2 p-4 min-w-[120px] transition-all duration-200 ease-organic ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              <Icon 
                name={tab?.icon} 
                size={20} 
                className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-muted-foreground'} 
              />
              <div className="text-center">
                <div className="text-sm font-medium">{tab?.label}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default TabNavigation;