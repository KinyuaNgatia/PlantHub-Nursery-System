import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import StepIndicator from './components/StepIndicator';
import BasicInfoStep from './components/BasicInfoStep';
import PricingInventoryStep from './components/PricingInventoryStep';
import DetailedDescriptionStep from './components/DetailedDescriptionStep';
import FormNavigation from './components/FormNavigation';
import AutoSaveIndicator from './components/AutoSaveIndicator';

const CreateEditListing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState('idle');
  const [lastSaved, setLastSaved] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  // Mock user data
  const mockUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    role: "planter"
  };

  // Form steps configuration
  const steps = [
    {
      id: 'basic',
      title: 'Basic Info',
      description: 'Plant details & image'
    },
    {
      id: 'pricing',
      title: 'Pricing',
      description: 'Price & inventory'
    },
    {
      id: 'details',
      title: 'Details',
      description: 'Description & images'
    }
  ];

  // Mock existing listing data for edit mode
  const mockExistingListing = {
    id: 1,
    plantName: "Cherry Tomato Seedlings",
    scientificName: "Solanum lycopersicum var. cerasiforme",
    category: "vegetables",
    primaryImage: {
      preview: "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg",
      name: "cherry-tomato-primary.jpg"
    },
    pricePerUnit: "2.50",
    availableQuantity: "50",
    bulkDiscount: {
      enabled: true,
      minQuantity: "10",
      discountPercent: "15"
    },
    description: `Premium cherry tomato seedlings grown from heirloom seeds. These compact, indeterminate plants produce abundant clusters of sweet, bite-sized tomatoes perfect for snacking, salads, and garnishes.\n\nKey Features:\n• Disease-resistant variety\n• High yield potential\n• Excellent flavor profile\n• Suitable for containers or garden beds`,
    growingInstructions: `Planting:\n• Plant after last frost date\n• Space 18-24 inches apart\n• Plant deep, burying 2/3 of stem\n• Provide support with cages or stakes\n\nSoil & Location:\n• Well-draining, fertile soil\n• Full sun (6-8 hours daily)\n• pH 6.0-6.8 preferred`,
    careRequirements: `Watering:\n• Deep, consistent watering\n• Avoid overhead watering\n• Mulch to retain moisture\n\nFertilization:\n• Balanced fertilizer at planting\n• Side-dress with compost monthly\n• Reduce nitrogen as fruiting begins`,
    additionalImages: [
      {
        id: 1,
        preview: "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg",
        name: "seedling-closeup.jpg"
      },
      {
        id: 2,
        preview: "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg",
        name: "mature-plant.jpg"
      }
    ],
    status: "pending"
  };

  // Initialize form data based on mode
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const editId = urlParams?.get('edit');
    
    if (editId) {
      setIsEditMode(true);
      setFormData(mockExistingListing);
    } else {
      setIsEditMode(false);
      setFormData({});
    }
  }, [location?.search]);

  // Auto-save functionality
  useEffect(() => {
    if (hasUnsavedChanges && Object.keys(formData)?.length > 0) {
      const autoSaveTimer = setTimeout(() => {
        handleAutoSave();
      }, 3000);

      return () => clearTimeout(autoSaveTimer);
    }
  }, [formData, hasUnsavedChanges]);

  const handleAutoSave = async () => {
    setAutoSaveStatus('saving');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setAutoSaveStatus('saved');
      setLastSaved(new Date());
      setHasUnsavedChanges(false);
      
      setTimeout(() => {
        setAutoSaveStatus('idle');
      }, 3000);
    } catch (error) {
      setAutoSaveStatus('error');
      setTimeout(() => {
        setAutoSaveStatus('idle');
      }, 3000);
    }
  };

  const handleFormDataChange = (stepData) => {
    setFormData(prev => ({ ...prev, ...stepData }));
    setHasUnsavedChanges(true);
    setErrors({}); // Clear errors when data changes
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData?.plantName?.trim()) {
          newErrors.plantName = 'Plant name is required';
        }
        if (!formData?.category) {
          newErrors.category = 'Category is required';
        }
        if (!formData?.primaryImage) {
          newErrors.primaryImage = 'Primary image is required';
        }
        break;

      case 2:
        if (!formData?.pricePerUnit || parseFloat(formData?.pricePerUnit) <= 0) {
          newErrors.pricePerUnit = 'Valid price is required';
        }
        if (!formData?.availableQuantity || parseInt(formData?.availableQuantity) <= 0) {
          newErrors.availableQuantity = 'Valid quantity is required';
        }
        if (formData?.bulkDiscount?.enabled) {
          if (!formData?.bulkDiscount?.minQuantity || parseInt(formData?.bulkDiscount?.minQuantity) < 2) {
            newErrors.bulkMinQuantity = 'Minimum quantity must be at least 2';
          }
          if (!formData?.bulkDiscount?.discountPercent || 
              parseFloat(formData?.bulkDiscount?.discountPercent) < 1 || 
              parseFloat(formData?.bulkDiscount?.discountPercent) > 50) {
            newErrors.bulkDiscountPercent = 'Discount must be between 1-50%';
          }
        }
        break;

      case 3:
        if (!formData?.description?.trim()) {
          newErrors.description = 'Description is required';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps?.length));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSaveDraft = async () => {
    setIsDraftSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setHasUnsavedChanges(false);
      setLastSaved(new Date());
      
      // Show success notification
      alert('Draft saved successfully!');
    } catch (error) {
      alert('Failed to save draft. Please try again.');
    } finally {
      setIsDraftSaving(false);
    }
  };

  const handleSubmit = async () => {
    // Validate all steps
    let allValid = true;
    for (let i = 1; i <= steps?.length; i++) {
      if (!validateStep(i)) {
        allValid = false;
        setCurrentStep(i);
        break;
      }
    }

    if (!allValid) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message and redirect
      alert(isEditMode 
        ? 'Listing updated successfully! Changes are pending admin approval.' :'Listing submitted successfully! It will be reviewed by our admin team.'
      );
      
      navigate('/planter-dashboard');
    } catch (error) {
      alert('Failed to submit listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    navigate('/login-registration');
  };

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/planter-dashboard' },
    { label: isEditMode ? 'Edit Listing' : 'Create Listing', path: '/create-edit-listing' }
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            data={formData}
            onChange={handleFormDataChange}
            errors={errors}
          />
        );
      case 2:
        return (
          <PricingInventoryStep
            data={formData}
            onChange={handleFormDataChange}
            errors={errors}
          />
        );
      case 3:
        return (
          <DetailedDescriptionStep
            data={formData}
            onChange={handleFormDataChange}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation 
        user={mockUser} 
        onLogout={handleLogout}
      />
      <main className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Header */}
          <div className="mb-6">
            <BreadcrumbTrail items={breadcrumbItems} className="mb-4" />
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <Icon name={isEditMode ? "Edit" : "Plus"} size={28} className="text-primary" />
                  {isEditMode ? 'Edit Listing' : 'Create New Listing'}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isEditMode 
                    ? 'Update your seedling listing details' :'Add your seedlings to the marketplace'
                  }
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <AutoSaveIndicator 
                  status={autoSaveStatus} 
                  lastSaved={lastSaved} 
                />
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/planter-dashboard')}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>

          {/* Step Indicator */}
          <StepIndicator
            currentStep={currentStep}
            totalSteps={steps?.length}
            steps={steps}
          />

          {/* Form Content */}
          <div className="mb-8">
            {renderStepContent()}
          </div>
        </div>
      </main>
      {/* Form Navigation */}
      <FormNavigation
        currentStep={currentStep}
        totalSteps={steps?.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSaveDraft={handleSaveDraft}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        isDraftSaving={isDraftSaving}
        hasUnsavedChanges={hasUnsavedChanges}
      />
    </div>
  );
};

export default CreateEditListing;