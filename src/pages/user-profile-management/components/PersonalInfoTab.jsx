import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PersonalInfoTab = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    showEmail: user?.privacy?.showEmail ?? true,
    showPhone: user?.privacy?.showPhone ?? false,
    showLocation: user?.privacy?.showLocation ?? true
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setHasChanges(true);
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (formData?.phone && !/^\+?[\d\s\-\(\)]+$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onUpdate({
        ...formData,
        privacy: {
          showEmail: formData?.showEmail,
          showPhone: formData?.showPhone,
          showLocation: formData?.showLocation
        }
      });
      setIsLoading(false);
      setHasChanges(false);
    }, 1000);
  };

  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          // Simulate reverse geocoding
          const mockLocation = "San Francisco, CA, USA";
          handleInputChange('location', mockLocation);
        },
        (error) => {
          console.error('Location detection failed:', error);
        }
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="User" size={20} />
          Basic Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            type="text"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            required
            placeholder="Enter your full name"
          />
          
          <Input
            label="Email Address"
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
            placeholder="your.email@example.com"
          />
          
          <Input
            label="Phone Number"
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            error={errors?.phone}
            placeholder="+1 (555) 123-4567"
          />
          
          <div className="relative">
            <Input
              label="Location"
              type="text"
              value={formData?.location}
              onChange={(e) => handleInputChange('location', e?.target?.value)}
              placeholder="City, State, Country"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLocationDetect}
              className="absolute right-2 top-8"
            >
              <Icon name="MapPin" size={16} />
            </Button>
          </div>
        </div>
        
        <div className="mt-4">
          <label className="block text-sm font-medium text-foreground mb-2">
            Bio
          </label>
          <textarea
            value={formData?.bio}
            onChange={(e) => handleInputChange('bio', e?.target?.value)}
            placeholder="Tell other planters about yourself and your gardening experience..."
            className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            rows={4}
            maxLength={500}
          />
          <div className="text-xs text-muted-foreground mt-1 text-right">
            {formData?.bio?.length}/500 characters
          </div>
        </div>
      </div>
      {/* Privacy Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Shield" size={20} />
          Privacy Settings
        </h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Show email address to other planters"
            description="Other users will be able to see your email address on your profile"
            checked={formData?.showEmail}
            onChange={(e) => handleInputChange('showEmail', e?.target?.checked)}
          />
          
          <Checkbox
            label="Show phone number to other planters"
            description="Your phone number will be visible for direct contact"
            checked={formData?.showPhone}
            onChange={(e) => handleInputChange('showPhone', e?.target?.checked)}
          />
          
          <Checkbox
            label="Show location to other planters"
            description="Your location helps buyers find local sellers"
            checked={formData?.showLocation}
            onChange={(e) => handleInputChange('showLocation', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Save Actions */}
      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setFormData({
              name: user?.name || '',
              email: user?.email || '',
              phone: user?.phone || '',
              location: user?.location || '',
              bio: user?.bio || '',
              showEmail: user?.privacy?.showEmail ?? true,
              showPhone: user?.privacy?.showPhone ?? false,
              showLocation: user?.privacy?.showLocation ?? true
            });
            setHasChanges(false);
            setErrors({});
          }}
          disabled={!hasChanges}
        >
          Reset Changes
        </Button>
        
        <Button
          onClick={handleSave}
          loading={isLoading}
          disabled={!hasChanges}
          iconName="Save"
          iconPosition="left"
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default PersonalInfoTab;