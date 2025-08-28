import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PromotionalContent = () => {
  const features = [
    {
      icon: 'Sprout',
      title: 'Quality Seedlings',
      description: 'Browse verified seedlings from trusted local growers'
    },
    {
      icon: 'Shield',
      title: 'Secure Transactions',
      description: 'Safe and secure payment processing for all purchases'
    },
    {
      icon: 'Users',
      title: 'Community Driven',
      description: 'Connect with fellow plant enthusiasts and growers'
    },
    {
      icon: 'TrendingUp',
      title: 'Grow Your Business',
      description: 'Expand your reach and increase sales through our platform'
    }
  ];

  return (
    <div className="hidden lg:flex lg:flex-col lg:justify-center bg-primary text-primary-foreground p-8 rounded-lg">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Sprout" size={32} className="text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Welcome to PlantHub</h2>
          <p className="text-primary-foreground/80">
            Your trusted marketplace for quality seedlings and nursery supplies
          </p>
        </div>
        
        <div className="space-y-6">
          {features?.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={feature?.icon} size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{feature?.title}</h3>
                <p className="text-sm text-primary-foreground/80">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-primary-foreground/5 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
              alt="User testimonial"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-medium text-sm">Sarah Johnson</p>
              <p className="text-xs text-primary-foreground/70">Verified Planter</p>
            </div>
          </div>
          <p className="text-sm text-primary-foreground/90 italic">
            "PlantHub has transformed my small nursery business. The platform is easy to use and I've connected with amazing customers!"
          </p>
        </div>
      </div>
    </div>
  );
};

export default PromotionalContent;