import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PreferencesTab = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    notifications: {
      email: {
        newOrders: user?.notifications?.email?.newOrders ?? true,
        orderUpdates: user?.notifications?.email?.orderUpdates ?? true,
        paymentReceived: user?.notifications?.email?.paymentReceived ?? true,
        listingApproved: user?.notifications?.email?.listingApproved ?? true,
        listingRejected: user?.notifications?.email?.listingRejected ?? true,
        marketingEmails: user?.notifications?.email?.marketingEmails ?? false,
        weeklyDigest: user?.notifications?.email?.weeklyDigest ?? true
      },
      push: {
        newOrders: user?.notifications?.push?.newOrders ?? true,
        orderUpdates: user?.notifications?.push?.orderUpdates ?? true,
        paymentReceived: user?.notifications?.push?.paymentReceived ?? false,
        listingApproved: user?.notifications?.push?.listingApproved ?? true,
        listingRejected: user?.notifications?.push?.listingRejected ?? true
      },
      sms: {
        newOrders: user?.notifications?.sms?.newOrders ?? false,
        orderUpdates: user?.notifications?.sms?.orderUpdates ?? false,
        paymentReceived: user?.notifications?.sms?.paymentReceived ?? false
      }
    },
    marketplace: {
      visibility: user?.marketplace?.visibility || 'public',
      autoAcceptOrders: user?.marketplace?.autoAcceptOrders ?? false,
      showInventoryCount: user?.marketplace?.showInventoryCount ?? true,
      allowBulkOrders: user?.marketplace?.allowBulkOrders ?? true,
      requireOrderNotes: user?.marketplace?.requireOrderNotes ?? false
    },
    communication: {
      allowDirectMessages: user?.communication?.allowDirectMessages ?? true,
      showOnlineStatus: user?.communication?.showOnlineStatus ?? true,
      autoReplyEnabled: user?.communication?.autoReplyEnabled ?? false,
      autoReplyMessage: user?.communication?.autoReplyMessage || "Thank you for your message! I'll get back to you within 24 hours."
    },
    language: user?.language || 'en',
    timezone: user?.timezone || 'America/New_York',
    currency: user?.currency || 'USD'
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'America/Phoenix', label: 'Arizona Time (MST)' },
    { value: 'America/Anchorage', label: 'Alaska Time (AKST)' },
    { value: 'Pacific/Honolulu', label: 'Hawaii Time (HST)' }
  ];

  const currencyOptions = [
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
    { value: 'CAD', label: 'Canadian Dollar (C$)' }
  ];

  const visibilityOptions = [
    { value: 'public', label: 'Public - Visible to all users' },
    { value: 'verified', label: 'Verified Users Only' },
    { value: 'private', label: 'Private - By invitation only' }
  ];

  const handleInputChange = (section, subsection, field, value) => {
    if (subsection) {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev?.[section],
          [subsection]: {
            ...prev?.[section]?.[subsection],
            [field]: value
          }
        }
      }));
    } else if (section) {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev?.[section],
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      onUpdate(formData);
      setIsLoading(false);
      setHasChanges(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Notification Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Bell" size={20} />
          Notification Preferences
        </h3>
        
        {/* Email Notifications */}
        <div className="mb-6">
          <h4 className="text-md font-medium text-foreground mb-3 flex items-center gap-2">
            <Icon name="Mail" size={16} />
            Email Notifications
          </h4>
          <div className="space-y-3 pl-6">
            <Checkbox
              label="New orders received"
              description="Get notified when someone places an order"
              checked={formData?.notifications?.email?.newOrders}
              onChange={(e) => handleInputChange('notifications', 'email', 'newOrders', e?.target?.checked)}
            />
            <Checkbox
              label="Order status updates"
              description="Updates on order processing, shipping, and delivery"
              checked={formData?.notifications?.email?.orderUpdates}
              onChange={(e) => handleInputChange('notifications', 'email', 'orderUpdates', e?.target?.checked)}
            />
            <Checkbox
              label="Payment received"
              description="Confirmation when payments are processed"
              checked={formData?.notifications?.email?.paymentReceived}
              onChange={(e) => handleInputChange('notifications', 'email', 'paymentReceived', e?.target?.checked)}
            />
            <Checkbox
              label="Listing approved"
              description="When your plant listings are approved by admin"
              checked={formData?.notifications?.email?.listingApproved}
              onChange={(e) => handleInputChange('notifications', 'email', 'listingApproved', e?.target?.checked)}
            />
            <Checkbox
              label="Listing rejected"
              description="When your plant listings need revision"
              checked={formData?.notifications?.email?.listingRejected}
              onChange={(e) => handleInputChange('notifications', 'email', 'listingRejected', e?.target?.checked)}
            />
            <Checkbox
              label="Weekly digest"
              description="Summary of your sales and marketplace activity"
              checked={formData?.notifications?.email?.weeklyDigest}
              onChange={(e) => handleInputChange('notifications', 'email', 'weeklyDigest', e?.target?.checked)}
            />
            <Checkbox
              label="Marketing emails"
              description="Tips, promotions, and marketplace updates"
              checked={formData?.notifications?.email?.marketingEmails}
              onChange={(e) => handleInputChange('notifications', 'email', 'marketingEmails', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Push Notifications */}
        <div className="mb-6">
          <h4 className="text-md font-medium text-foreground mb-3 flex items-center gap-2">
            <Icon name="Smartphone" size={16} />
            Push Notifications
          </h4>
          <div className="space-y-3 pl-6">
            <Checkbox
              label="New orders received"
              checked={formData?.notifications?.push?.newOrders}
              onChange={(e) => handleInputChange('notifications', 'push', 'newOrders', e?.target?.checked)}
            />
            <Checkbox
              label="Order status updates"
              checked={formData?.notifications?.push?.orderUpdates}
              onChange={(e) => handleInputChange('notifications', 'push', 'orderUpdates', e?.target?.checked)}
            />
            <Checkbox
              label="Payment received"
              checked={formData?.notifications?.push?.paymentReceived}
              onChange={(e) => handleInputChange('notifications', 'push', 'paymentReceived', e?.target?.checked)}
            />
            <Checkbox
              label="Listing approved"
              checked={formData?.notifications?.push?.listingApproved}
              onChange={(e) => handleInputChange('notifications', 'push', 'listingApproved', e?.target?.checked)}
            />
            <Checkbox
              label="Listing rejected"
              checked={formData?.notifications?.push?.listingRejected}
              onChange={(e) => handleInputChange('notifications', 'push', 'listingRejected', e?.target?.checked)}
            />
          </div>
        </div>

        {/* SMS Notifications */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-3 flex items-center gap-2">
            <Icon name="MessageSquare" size={16} />
            SMS Notifications
          </h4>
          <div className="space-y-3 pl-6">
            <Checkbox
              label="New orders received"
              description="Text alerts for urgent order notifications"
              checked={formData?.notifications?.sms?.newOrders}
              onChange={(e) => handleInputChange('notifications', 'sms', 'newOrders', e?.target?.checked)}
            />
            <Checkbox
              label="Order status updates"
              checked={formData?.notifications?.sms?.orderUpdates}
              onChange={(e) => handleInputChange('notifications', 'sms', 'orderUpdates', e?.target?.checked)}
            />
            <Checkbox
              label="Payment received"
              checked={formData?.notifications?.sms?.paymentReceived}
              onChange={(e) => handleInputChange('notifications', 'sms', 'paymentReceived', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Marketplace Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Store" size={20} />
          Marketplace Settings
        </h3>
        
        <div className="space-y-4">
          <Select
            label="Profile Visibility"
            description="Control who can see your profile and listings"
            options={visibilityOptions}
            value={formData?.marketplace?.visibility}
            onChange={(value) => handleInputChange('marketplace', null, 'visibility', value)}
          />
          
          <Checkbox
            label="Auto-accept orders"
            description="Automatically accept orders without manual approval"
            checked={formData?.marketplace?.autoAcceptOrders}
            onChange={(e) => handleInputChange('marketplace', null, 'autoAcceptOrders', e?.target?.checked)}
          />
          
          <Checkbox
            label="Show inventory count"
            description="Display available quantity for each plant listing"
            checked={formData?.marketplace?.showInventoryCount}
            onChange={(e) => handleInputChange('marketplace', null, 'showInventoryCount', e?.target?.checked)}
          />
          
          <Checkbox
            label="Allow bulk orders"
            description="Enable customers to order large quantities"
            checked={formData?.marketplace?.allowBulkOrders}
            onChange={(e) => handleInputChange('marketplace', null, 'allowBulkOrders', e?.target?.checked)}
          />
          
          <Checkbox
            label="Require order notes"
            description="Make customer notes mandatory for all orders"
            checked={formData?.marketplace?.requireOrderNotes}
            onChange={(e) => handleInputChange('marketplace', null, 'requireOrderNotes', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Communication Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="MessageCircle" size={20} />
          Communication Settings
        </h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Allow direct messages"
            description="Let other users send you private messages"
            checked={formData?.communication?.allowDirectMessages}
            onChange={(e) => handleInputChange('communication', null, 'allowDirectMessages', e?.target?.checked)}
          />
          
          <Checkbox
            label="Show online status"
            description="Display when you're active on the platform"
            checked={formData?.communication?.showOnlineStatus}
            onChange={(e) => handleInputChange('communication', null, 'showOnlineStatus', e?.target?.checked)}
          />
          
          <Checkbox
            label="Enable auto-reply"
            description="Automatically respond to messages when you're away"
            checked={formData?.communication?.autoReplyEnabled}
            onChange={(e) => handleInputChange('communication', null, 'autoReplyEnabled', e?.target?.checked)}
          />
          
          {formData?.communication?.autoReplyEnabled && (
            <div className="pl-6">
              <label className="block text-sm font-medium text-foreground mb-2">
                Auto-reply message
              </label>
              <textarea
                value={formData?.communication?.autoReplyMessage}
                onChange={(e) => handleInputChange('communication', null, 'autoReplyMessage', e?.target?.value)}
                placeholder="Enter your auto-reply message..."
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                rows={3}
                maxLength={200}
              />
              <div className="text-xs text-muted-foreground mt-1 text-right">
                {formData?.communication?.autoReplyMessage?.length}/200 characters
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Regional Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Globe" size={20} />
          Regional Settings
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Language"
            options={languageOptions}
            value={formData?.language}
            onChange={(value) => handleInputChange(null, null, 'language', value)}
          />
          
          <Select
            label="Timezone"
            options={timezoneOptions}
            value={formData?.timezone}
            onChange={(value) => handleInputChange(null, null, 'timezone', value)}
            searchable
          />
          
          <Select
            label="Currency"
            options={currencyOptions}
            value={formData?.currency}
            onChange={(value) => handleInputChange(null, null, 'currency', value)}
          />
        </div>
      </div>
      {/* Account Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Settings" size={20} />
          Account Actions
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-md">
            <div>
              <h4 className="font-medium text-foreground">Export Account Data</h4>
              <p className="text-sm text-muted-foreground">Download all your account information and data</p>
            </div>
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export Data
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-muted rounded-md">
            <div>
              <h4 className="font-medium text-foreground">Deactivate Account</h4>
              <p className="text-sm text-muted-foreground">Temporarily disable your account</p>
            </div>
            <Button variant="outline" iconName="Pause" iconPosition="left">
              Deactivate
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-error/10 border border-error/20 rounded-md">
            <div>
              <h4 className="font-medium text-error">Delete Account</h4>
              <p className="text-sm text-error/80">Permanently delete your account and all data</p>
            </div>
            <Button variant="destructive" iconName="Trash2" iconPosition="left">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
      {/* Save Actions */}
      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setFormData({
              notifications: {
                email: {
                  newOrders: user?.notifications?.email?.newOrders ?? true,
                  orderUpdates: user?.notifications?.email?.orderUpdates ?? true,
                  paymentReceived: user?.notifications?.email?.paymentReceived ?? true,
                  listingApproved: user?.notifications?.email?.listingApproved ?? true,
                  listingRejected: user?.notifications?.email?.listingRejected ?? true,
                  marketingEmails: user?.notifications?.email?.marketingEmails ?? false,
                  weeklyDigest: user?.notifications?.email?.weeklyDigest ?? true
                },
                push: {
                  newOrders: user?.notifications?.push?.newOrders ?? true,
                  orderUpdates: user?.notifications?.push?.orderUpdates ?? true,
                  paymentReceived: user?.notifications?.push?.paymentReceived ?? false,
                  listingApproved: user?.notifications?.push?.listingApproved ?? true,
                  listingRejected: user?.notifications?.push?.listingRejected ?? true
                },
                sms: {
                  newOrders: user?.notifications?.sms?.newOrders ?? false,
                  orderUpdates: user?.notifications?.sms?.orderUpdates ?? false,
                  paymentReceived: user?.notifications?.sms?.paymentReceived ?? false
                }
              },
              marketplace: {
                visibility: user?.marketplace?.visibility || 'public',
                autoAcceptOrders: user?.marketplace?.autoAcceptOrders ?? false,
                showInventoryCount: user?.marketplace?.showInventoryCount ?? true,
                allowBulkOrders: user?.marketplace?.allowBulkOrders ?? true,
                requireOrderNotes: user?.marketplace?.requireOrderNotes ?? false
              },
              communication: {
                allowDirectMessages: user?.communication?.allowDirectMessages ?? true,
                showOnlineStatus: user?.communication?.showOnlineStatus ?? true,
                autoReplyEnabled: user?.communication?.autoReplyEnabled ?? false,
                autoReplyMessage: user?.communication?.autoReplyMessage || "Thank you for your message! I'll get back to you within 24 hours."
              },
              language: user?.language || 'en',
              timezone: user?.timezone || 'America/New_York',
              currency: user?.currency || 'USD'
            });
            setHasChanges(false);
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
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default PreferencesTab;