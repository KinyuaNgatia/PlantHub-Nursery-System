import React from 'react';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PricingInventoryStep = ({ data, onChange, errors }) => {
  const handleInputChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const handleBulkDiscountChange = (field, value) => {
    onChange({
      ...data,
      bulkDiscount: {
        ...data?.bulkDiscount,
        [field]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="DollarSign" size={20} className="text-primary" />
          Pricing Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Price per Unit"
            type="number"
            placeholder="0.00"
            value={data?.pricePerUnit || ''}
            onChange={(e) => handleInputChange('pricePerUnit', e?.target?.value)}
            error={errors?.pricePerUnit}
            required
            min="0"
            step="0.01"
            description="Price in USD"
            className="col-span-1"
          />
          
          <Input
            label="Available Quantity"
            type="number"
            placeholder="0"
            value={data?.availableQuantity || ''}
            onChange={(e) => handleInputChange('availableQuantity', e?.target?.value)}
            error={errors?.availableQuantity}
            required
            min="1"
            description="Number of seedlings available"
            className="col-span-1"
          />
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Icon name="Percent" size={20} className="text-primary" />
            Bulk Discount (Optional)
          </h3>
          <Checkbox
            label="Enable bulk discount"
            checked={data?.bulkDiscount?.enabled || false}
            onChange={(e) => handleBulkDiscountChange('enabled', e?.target?.checked)}
          />
        </div>
        
        {data?.bulkDiscount?.enabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
            <Input
              label="Minimum Quantity"
              type="number"
              placeholder="10"
              value={data?.bulkDiscount?.minQuantity || ''}
              onChange={(e) => handleBulkDiscountChange('minQuantity', e?.target?.value)}
              error={errors?.bulkMinQuantity}
              min="2"
              description="Minimum quantity for bulk discount"
              className="col-span-1"
            />
            
            <Input
              label="Discount Percentage"
              type="number"
              placeholder="10"
              value={data?.bulkDiscount?.discountPercent || ''}
              onChange={(e) => handleBulkDiscountChange('discountPercent', e?.target?.value)}
              error={errors?.bulkDiscountPercent}
              min="1"
              max="50"
              description="Discount percentage (1-50%)"
              className="col-span-1"
            />
          </div>
        )}
      </div>
      <div className="bg-muted/50 rounded-lg p-4">
        <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
          <Icon name="Calculator" size={16} className="text-primary" />
          Pricing Summary
        </h4>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Regular Price:</span>
            <span className="font-medium text-foreground">
              ${data?.pricePerUnit ? parseFloat(data?.pricePerUnit)?.toFixed(2) : '0.00'}
            </span>
          </div>
          
          {data?.bulkDiscount?.enabled && data?.bulkDiscount?.discountPercent && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Bulk Price ({data?.bulkDiscount?.minQuantity || 0}+ units):
              </span>
              <span className="font-medium text-success">
                ${data?.pricePerUnit 
                  ? (parseFloat(data?.pricePerUnit) * (1 - (parseFloat(data?.bulkDiscount?.discountPercent) || 0) / 100))?.toFixed(2)
                  : '0.00'
                }
              </span>
            </div>
          )}
          
          <div className="flex justify-between pt-2 border-t border-border">
            <span className="text-muted-foreground">Total Inventory Value:</span>
            <span className="font-semibold text-foreground">
              ${data?.pricePerUnit && data?.availableQuantity 
                ? (parseFloat(data?.pricePerUnit) * parseInt(data?.availableQuantity || 0))?.toFixed(2)
                : '0.00'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingInventoryStep;