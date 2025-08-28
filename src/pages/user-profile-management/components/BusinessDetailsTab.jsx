import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';


const BusinessDetailsTab = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    nurseryName: user?.nurseryName || '',
    nurseryDescription: user?.nurseryDescription || '',
    specialties: user?.specialties || [],
    businessType: user?.businessType || '',
    yearsExperience: user?.yearsExperience || '',
    certifications: user?.certifications || [],
    serviceArea: user?.serviceArea || '',
    businessHours: user?.businessHours || {
      monday: { open: '09:00', close: '17:00', closed: false },
      tuesday: { open: '09:00', close: '17:00', closed: false },
      wednesday: { open: '09:00', close: '17:00', closed: false },
      thursday: { open: '09:00', close: '17:00', closed: false },
      friday: { open: '09:00', close: '17:00', closed: false },
      saturday: { open: '10:00', close: '16:00', closed: false },
      sunday: { open: '10:00', close: '16:00', closed: true }
    }
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState([
    {
      id: 1,
      name: "Business License.pdf",
      type: "business_license",
      uploadDate: "2024-08-15",
      status: "verified"
    },
    {
      id: 2,
      name: "Nursery Certification.pdf",
      type: "certification",
      uploadDate: "2024-08-20",
      status: "pending"
    }
  ]);

  const specialtyOptions = [
    { value: 'vegetables', label: 'Vegetable Seedlings' },
    { value: 'flowers', label: 'Flower Seedlings' },
    { value: 'herbs', label: 'Herb Plants' },
    { value: 'trees', label: 'Tree Saplings' },
    { value: 'succulents', label: 'Succulents & Cacti' },
    { value: 'indoor', label: 'Indoor Plants' },
    { value: 'organic', label: 'Organic Plants' },
    { value: 'native', label: 'Native Species' }
  ];

  const businessTypeOptions = [
    { value: 'individual', label: 'Individual Grower' },
    { value: 'small_nursery', label: 'Small Nursery' },
    { value: 'commercial', label: 'Commercial Nursery' },
    { value: 'cooperative', label: 'Grower Cooperative' }
  ];

  const experienceOptions = [
    { value: '1-2', label: '1-2 years' },
    { value: '3-5', label: '3-5 years' },
    { value: '6-10', label: '6-10 years' },
    { value: '10+', label: '10+ years' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setHasChanges(true);
    
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleBusinessHoursChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      businessHours: {
        ...prev?.businessHours,
        [day]: {
          ...prev?.businessHours?.[day],
          [field]: value
        }
      }
    }));
    setHasChanges(true);
  };

  const handleDocumentUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    const newDoc = {
      id: Date.now(),
      name: file?.name,
      type: "other",
      uploadDate: new Date()?.toISOString()?.split('T')?.[0],
      status: "pending"
    };

    setUploadedDocuments(prev => [...prev, newDoc]);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.nurseryName?.trim()) {
      newErrors.nurseryName = 'Nursery name is required';
    }
    
    if (!formData?.nurseryDescription?.trim()) {
      newErrors.nurseryDescription = 'Business description is required';
    }
    
    if (formData?.specialties?.length === 0) {
      newErrors.specialties = 'Please select at least one specialty';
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

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="space-y-6">
      {/* Business Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Building2" size={20} />
          Business Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nursery/Business Name"
            type="text"
            value={formData?.nurseryName}
            onChange={(e) => handleInputChange('nurseryName', e?.target?.value)}
            error={errors?.nurseryName}
            required
            placeholder="Green Thumb Nursery"
          />
          
          <Select
            label="Business Type"
            options={businessTypeOptions}
            value={formData?.businessType}
            onChange={(value) => handleInputChange('businessType', value)}
            placeholder="Select business type"
          />
          
          <Select
            label="Years of Experience"
            options={experienceOptions}
            value={formData?.yearsExperience}
            onChange={(value) => handleInputChange('yearsExperience', value)}
            placeholder="Select experience level"
          />
          
          <Input
            label="Service Area (miles)"
            type="number"
            value={formData?.serviceArea}
            onChange={(e) => handleInputChange('serviceArea', e?.target?.value)}
            placeholder="25"
            description="Delivery radius in miles"
          />
        </div>
        
        <div className="mt-4">
          <label className="block text-sm font-medium text-foreground mb-2">
            Business Description *
          </label>
          <textarea
            value={formData?.nurseryDescription}
            onChange={(e) => handleInputChange('nurseryDescription', e?.target?.value)}
            placeholder="Describe your nursery, growing methods, and what makes your plants special..."
            className={`w-full px-3 py-2 border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none ${
              errors?.nurseryDescription ? 'border-error' : 'border-border'
            }`}
            rows={4}
            maxLength={1000}
          />
          {errors?.nurseryDescription && (
            <p className="text-error text-xs mt-1">{errors?.nurseryDescription}</p>
          )}
          <div className="text-xs text-muted-foreground mt-1 text-right">
            {formData?.nurseryDescription?.length}/1000 characters
          </div>
        </div>
        
        <div className="mt-4">
          <Select
            label="Plant Specialties"
            description="Select all plant types you specialize in"
            options={specialtyOptions}
            value={formData?.specialties}
            onChange={(value) => handleInputChange('specialties', value)}
            error={errors?.specialties}
            multiple
            searchable
            required
            placeholder="Choose your specialties"
          />
        </div>
      </div>
      {/* Business Hours */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Clock" size={20} />
          Business Hours
        </h3>
        
        <div className="space-y-3">
          {days?.map(day => (
            <div key={day} className="flex items-center gap-4 p-3 bg-muted rounded-md">
              <div className="w-20">
                <span className="text-sm font-medium text-foreground capitalize">{day}</span>
              </div>
              
              <Checkbox
                label="Closed"
                checked={formData?.businessHours?.[day]?.closed}
                onChange={(e) => handleBusinessHoursChange(day, 'closed', e?.target?.checked)}
                size="sm"
              />
              
              {!formData?.businessHours?.[day]?.closed && (
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={formData?.businessHours?.[day]?.open}
                    onChange={(e) => handleBusinessHoursChange(day, 'open', e?.target?.value)}
                    className="px-2 py-1 border border-border rounded text-sm bg-input"
                  />
                  <span className="text-muted-foreground">to</span>
                  <input
                    type="time"
                    value={formData?.businessHours?.[day]?.close}
                    onChange={(e) => handleBusinessHoursChange(day, 'close', e?.target?.value)}
                    className="px-2 py-1 border border-border rounded text-sm bg-input"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Verification Documents */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="FileText" size={20} />
          Verification Documents
        </h3>
        
        <div className="space-y-3 mb-4">
          {uploadedDocuments?.map(doc => (
            <div key={doc?.id} className="flex items-center justify-between p-3 bg-muted rounded-md">
              <div className="flex items-center gap-3">
                <Icon name="FileText" size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{doc?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Uploaded on {new Date(doc.uploadDate)?.toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  doc?.status === 'verified' 
                    ? 'bg-success text-success-foreground' 
                    : doc?.status === 'pending' ?'bg-warning text-warning-foreground' :'bg-error text-error-foreground'
                }`}>
                  {doc?.status === 'verified' ? 'Verified' : doc?.status === 'pending' ? 'Pending' : 'Rejected'}
                </span>
                
                <Button variant="ghost" size="sm">
                  <Icon name="Trash2" size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
          <Icon name="Upload" size={24} className="mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-foreground mb-2">Upload verification documents</p>
          <p className="text-xs text-muted-foreground mb-4">
            Business license, certifications, or other relevant documents (PDF, JPG, PNG)
          </p>
          
          <label className="cursor-pointer">
            <Button variant="outline" asChild>
              <span>Choose Files</span>
            </Button>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleDocumentUpload}
              className="hidden"
              multiple
            />
          </label>
        </div>
      </div>
      {/* Save Actions */}
      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setFormData({
              nurseryName: user?.nurseryName || '',
              nurseryDescription: user?.nurseryDescription || '',
              specialties: user?.specialties || [],
              businessType: user?.businessType || '',
              yearsExperience: user?.yearsExperience || '',
              certifications: user?.certifications || [],
              serviceArea: user?.serviceArea || '',
              businessHours: user?.businessHours || {
                monday: { open: '09:00', close: '17:00', closed: false },
                tuesday: { open: '09:00', close: '17:00', closed: false },
                wednesday: { open: '09:00', close: '17:00', closed: false },
                thursday: { open: '09:00', close: '17:00', closed: false },
                friday: { open: '09:00', close: '17:00', closed: false },
                saturday: { open: '10:00', close: '16:00', closed: false },
                sunday: { open: '10:00', close: '16:00', closed: true }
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

export default BusinessDetailsTab;