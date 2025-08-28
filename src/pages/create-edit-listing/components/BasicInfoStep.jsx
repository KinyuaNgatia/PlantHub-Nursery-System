import React, { useState, useRef } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const BasicInfoStep = ({ data, onChange, errors }) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const categories = [
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'fruits', label: 'Fruits' },
    { value: 'herbs', label: 'Herbs & Spices' },
    { value: 'flowers', label: 'Flowers' },
    { value: 'trees', label: 'Trees & Shrubs' },
    { value: 'succulents', label: 'Succulents' },
    { value: 'indoor', label: 'Indoor Plants' },
    { value: 'medicinal', label: 'Medicinal Plants' }
  ];

  const handleInputChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFileUpload(e?.dataTransfer?.files?.[0]);
    }
  };

  const handleFileUpload = (file) => {
    if (file && file?.type?.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleInputChange('primaryImage', {
          file: file,
          preview: e?.target?.result,
          name: file?.name
        });
      };
      reader?.readAsDataURL(file);
    }
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFileUpload(e?.target?.files?.[0]);
    }
  };

  const removeImage = () => {
    handleInputChange('primaryImage', null);
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Info" size={20} className="text-primary" />
          Basic Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Plant Name"
            type="text"
            placeholder="e.g., Cherry Tomato"
            value={data?.plantName || ''}
            onChange={(e) => handleInputChange('plantName', e?.target?.value)}
            error={errors?.plantName}
            required
            className="col-span-1"
          />
          
          <Input
            label="Scientific Name"
            type="text"
            placeholder="e.g., Solanum lycopersicum"
            value={data?.scientificName || ''}
            onChange={(e) => handleInputChange('scientificName', e?.target?.value)}
            error={errors?.scientificName}
            description="Optional but recommended for accuracy"
            className="col-span-1"
          />
          
          <div className="col-span-1 md:col-span-2">
            <Select
              label="Category"
              placeholder="Select plant category"
              options={categories}
              value={data?.category || ''}
              onChange={(value) => handleInputChange('category', value)}
              error={errors?.category}
              required
              searchable
              className="w-full"
            />
          </div>
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Image" size={20} className="text-primary" />
          Primary Image
        </h3>
        
        {data?.primaryImage ? (
          <div className="relative">
            <div className="relative w-full h-64 rounded-lg overflow-hidden border border-border">
              <Image
                src={data?.primaryImage?.preview}
                alt="Primary plant image"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={removeImage}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  Remove
                </Button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {data?.primaryImage?.name}
            </p>
          </div>
        ) : (
          <div
            className={`
              relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200
              ${dragActive 
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
              }
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                <Icon name="Upload" size={24} className="text-muted-foreground" />
              </div>
              
              <div>
                <p className="text-sm font-medium text-foreground">
                  Drop your image here, or{' '}
                  <span className="text-primary cursor-pointer hover:underline">
                    browse
                  </span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Supports: JPG, PNG, WebP (Max 5MB)
                </p>
              </div>
            </div>
          </div>
        )}
        
        {errors?.primaryImage && (
          <p className="text-error text-sm mt-2">{errors?.primaryImage}</p>
        )}
      </div>
    </div>
  );
};

export default BasicInfoStep;