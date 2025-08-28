import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PaymentSettingsTab = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    bankAccount: {
      accountHolderName: user?.bankAccount?.accountHolderName || '',
      bankName: user?.bankAccount?.bankName || '',
      accountNumber: user?.bankAccount?.accountNumber || '',
      routingNumber: user?.bankAccount?.routingNumber || '',
      accountType: user?.bankAccount?.accountType || 'checking'
    },
    paypalEmail: user?.paypalEmail || '',
    preferredPaymentMethod: user?.preferredPaymentMethod || 'bank',
    autoWithdraw: user?.autoWithdraw || false,
    withdrawalThreshold: user?.withdrawalThreshold || '100',
    taxInfo: {
      taxId: user?.taxInfo?.taxId || '',
      businessName: user?.taxInfo?.businessName || '',
      address: user?.taxInfo?.address || ''
    }
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState({
    bank: 'pending',
    paypal: 'verified',
    tax: 'not_submitted'
  });

  const accountTypeOptions = [
    { value: 'checking', label: 'Checking Account' },
    { value: 'savings', label: 'Savings Account' }
  ];

  const paymentMethodOptions = [
    { value: 'bank', label: 'Bank Transfer' },
    { value: 'paypal', label: 'PayPal' }
  ];

  const handleInputChange = (section, field, value) => {
    if (section) {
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
    
    const errorKey = section ? `${section}.${field}` : field;
    if (errors?.[errorKey]) {
      setErrors(prev => ({
        ...prev,
        [errorKey]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (formData?.preferredPaymentMethod === 'bank') {
      if (!formData?.bankAccount?.accountHolderName?.trim()) {
        newErrors['bankAccount.accountHolderName'] = 'Account holder name is required';
      }
      if (!formData?.bankAccount?.bankName?.trim()) {
        newErrors['bankAccount.bankName'] = 'Bank name is required';
      }
      if (!formData?.bankAccount?.accountNumber?.trim()) {
        newErrors['bankAccount.accountNumber'] = 'Account number is required';
      }
      if (!formData?.bankAccount?.routingNumber?.trim()) {
        newErrors['bankAccount.routingNumber'] = 'Routing number is required';
      } else if (!/^\d{9}$/?.test(formData?.bankAccount?.routingNumber)) {
        newErrors['bankAccount.routingNumber'] = 'Routing number must be 9 digits';
      }
    }
    
    if (formData?.preferredPaymentMethod === 'paypal') {
      if (!formData?.paypalEmail?.trim()) {
        newErrors.paypalEmail = 'PayPal email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.paypalEmail)) {
        newErrors.paypalEmail = 'Please enter a valid email address';
      }
    }
    
    if (formData?.withdrawalThreshold && (isNaN(formData?.withdrawalThreshold) || parseFloat(formData?.withdrawalThreshold) < 10)) {
      newErrors.withdrawalThreshold = 'Minimum withdrawal threshold is $10';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      onUpdate(formData);
      setIsLoading(false);
      setHasChanges(false);
    }, 1000);
  };

  const maskAccountNumber = (accountNumber) => {
    if (!accountNumber) return '';
    return '*'?.repeat(accountNumber?.length - 4) + accountNumber?.slice(-4);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <Icon name="CheckCircle" size={16} className="text-success" />;
      case 'pending':
        return <Icon name="Clock" size={16} className="text-warning" />;
      case 'rejected':
        return <Icon name="XCircle" size={16} className="text-error" />;
      default:
        return <Icon name="AlertCircle" size={16} className="text-muted-foreground" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'verified':
        return 'Verified';
      case 'pending':
        return 'Pending Verification';
      case 'rejected':
        return 'Verification Failed';
      default:
        return 'Not Submitted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Payment Method Selection */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="CreditCard" size={20} />
          Payment Methods
        </h3>
        
        <Select
          label="Preferred Payment Method"
          description="Choose how you'd like to receive payments"
          options={paymentMethodOptions}
          value={formData?.preferredPaymentMethod}
          onChange={(value) => handleInputChange(null, 'preferredPaymentMethod', value)}
          className="mb-6"
        />

        {/* Bank Account Details */}
        {formData?.preferredPaymentMethod === 'bank' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-md font-medium text-foreground">Bank Account Information</h4>
              <div className="flex items-center gap-2">
                {getStatusIcon(verificationStatus?.bank)}
                <span className="text-sm text-muted-foreground">
                  {getStatusText(verificationStatus?.bank)}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Account Holder Name"
                type="text"
                value={formData?.bankAccount?.accountHolderName}
                onChange={(e) => handleInputChange('bankAccount', 'accountHolderName', e?.target?.value)}
                error={errors?.['bankAccount.accountHolderName']}
                required
                placeholder="John Doe"
              />
              
              <Input
                label="Bank Name"
                type="text"
                value={formData?.bankAccount?.bankName}
                onChange={(e) => handleInputChange('bankAccount', 'bankName', e?.target?.value)}
                error={errors?.['bankAccount.bankName']}
                required
                placeholder="Chase Bank"
              />
              
              <div className="relative">
                <Input
                  label="Account Number"
                  type={showBankDetails ? "text" : "password"}
                  value={formData?.bankAccount?.accountNumber}
                  onChange={(e) => handleInputChange('bankAccount', 'accountNumber', e?.target?.value)}
                  error={errors?.['bankAccount.accountNumber']}
                  required
                  placeholder="1234567890"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowBankDetails(!showBankDetails)}
                  className="absolute right-2 top-8"
                >
                  <Icon name={showBankDetails ? "EyeOff" : "Eye"} size={16} />
                </Button>
              </div>
              
              <Input
                label="Routing Number"
                type="text"
                value={formData?.bankAccount?.routingNumber}
                onChange={(e) => handleInputChange('bankAccount', 'routingNumber', e?.target?.value)}
                error={errors?.['bankAccount.routingNumber']}
                required
                placeholder="123456789"
                description="9-digit routing number"
              />
              
              <Select
                label="Account Type"
                options={accountTypeOptions}
                value={formData?.bankAccount?.accountType}
                onChange={(value) => handleInputChange('bankAccount', 'accountType', value)}
              />
            </div>
          </div>
        )}

        {/* PayPal Details */}
        {formData?.preferredPaymentMethod === 'paypal' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-md font-medium text-foreground">PayPal Information</h4>
              <div className="flex items-center gap-2">
                {getStatusIcon(verificationStatus?.paypal)}
                <span className="text-sm text-muted-foreground">
                  {getStatusText(verificationStatus?.paypal)}
                </span>
              </div>
            </div>
            
            <Input
              label="PayPal Email Address"
              type="email"
              value={formData?.paypalEmail}
              onChange={(e) => handleInputChange(null, 'paypalEmail', e?.target?.value)}
              error={errors?.paypalEmail}
              required
              placeholder="your.paypal@email.com"
              description="Must match your PayPal account email"
            />
          </div>
        )}
      </div>
      {/* Withdrawal Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="DollarSign" size={20} />
          Withdrawal Settings
        </h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Enable automatic withdrawals"
            description="Automatically transfer earnings when threshold is reached"
            checked={formData?.autoWithdraw}
            onChange={(e) => handleInputChange(null, 'autoWithdraw', e?.target?.checked)}
          />
          
          {formData?.autoWithdraw && (
            <Input
              label="Withdrawal Threshold"
              type="number"
              value={formData?.withdrawalThreshold}
              onChange={(e) => handleInputChange(null, 'withdrawalThreshold', e?.target?.value)}
              error={errors?.withdrawalThreshold}
              placeholder="100"
              description="Minimum amount before automatic withdrawal (USD)"
              min="10"
              step="10"
            />
          )}
        </div>
      </div>
      {/* Tax Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="FileText" size={20} />
          Tax Information
        </h3>
        
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            Required for tax reporting purposes (Form 1099-K)
          </p>
          <div className="flex items-center gap-2">
            {getStatusIcon(verificationStatus?.tax)}
            <span className="text-sm text-muted-foreground">
              {getStatusText(verificationStatus?.tax)}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Tax ID / SSN"
            type="text"
            value={formData?.taxInfo?.taxId}
            onChange={(e) => handleInputChange('taxInfo', 'taxId', e?.target?.value)}
            placeholder="XXX-XX-XXXX"
            description="Social Security Number or EIN"
          />
          
          <Input
            label="Business Name (if applicable)"
            type="text"
            value={formData?.taxInfo?.businessName}
            onChange={(e) => handleInputChange('taxInfo', 'businessName', e?.target?.value)}
            placeholder="Your Business Name"
          />
        </div>
        
        <div className="mt-4">
          <Input
            label="Business Address"
            type="text"
            value={formData?.taxInfo?.address}
            onChange={(e) => handleInputChange('taxInfo', 'address', e?.target?.value)}
            placeholder="123 Main St, City, State, ZIP"
            description="Address for tax documentation"
          />
        </div>
      </div>
      {/* Current Balance */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Wallet" size={20} />
          Account Balance
        </h3>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-foreground">$247.85</p>
            <p className="text-sm text-muted-foreground">Available for withdrawal</p>
          </div>
          
          <Button variant="outline" iconName="Download" iconPosition="left">
            Request Withdrawal
          </Button>
        </div>
        
        <div className="mt-4 p-3 bg-muted rounded-md">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Pending payments:</span>
            <span className="font-medium text-foreground">$52.30</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-muted-foreground">Processing fees:</span>
            <span className="font-medium text-foreground">-$7.45</span>
          </div>
        </div>
      </div>
      {/* Save Actions */}
      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setFormData({
              bankAccount: {
                accountHolderName: user?.bankAccount?.accountHolderName || '',
                bankName: user?.bankAccount?.bankName || '',
                accountNumber: user?.bankAccount?.accountNumber || '',
                routingNumber: user?.bankAccount?.routingNumber || '',
                accountType: user?.bankAccount?.accountType || 'checking'
              },
              paypalEmail: user?.paypalEmail || '',
              preferredPaymentMethod: user?.preferredPaymentMethod || 'bank',
              autoWithdraw: user?.autoWithdraw || false,
              withdrawalThreshold: user?.withdrawalThreshold || '100',
              taxInfo: {
                taxId: user?.taxInfo?.taxId || '',
                businessName: user?.taxInfo?.businessName || '',
                address: user?.taxInfo?.address || ''
              }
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

export default PaymentSettingsTab;