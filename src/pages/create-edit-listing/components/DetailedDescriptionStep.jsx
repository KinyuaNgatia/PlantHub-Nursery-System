import React, { useState, useRef } from 'react';

import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const DetailedDescriptionStep = ({ data, onChange, errors }) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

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
    
    if (e?.dataTransfer?.files) {
      handleMultipleFileUpload(Array.from(e?.dataTransfer?.files));
    }
  };

  const handleMultipleFileUpload = (files) => {
    const imageFiles = files?.filter(file => file?.type?.startsWith('image/'));
    const currentImages = data?.additionalImages || [];
    
    imageFiles?.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage = {
          id: Date.now() + Math.random(),
          file: file,
          preview: e?.target?.result,
          name: file?.name
        };
        
        handleInputChange('additionalImages', [...currentImages, newImage]);
      };
      reader?.readAsDataURL(file);
    });
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files) {
      handleMultipleFileUpload(Array.from(e?.target?.files));
    }
  };

  const removeImage = (imageId) => {
    const updatedImages = (data?.additionalImages || [])?.filter(img => img?.id !== imageId);
    handleInputChange('additionalImages', updatedImages);
  };

  const reorderImages = (fromIndex, toIndex) => {
    const images = [...(data?.additionalImages || [])];
    const [movedImage] = images?.splice(fromIndex, 1);
    images?.splice(toIndex, 0, movedImage);
    handleInputChange('additionalImages', images);
  };

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="FileText" size={20} className="text-primary" />
          Plant Description
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Detailed Description *
            </label>
            <textarea
              value={data?.description || ''}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
              placeholder={`Describe your seedlings in detail. Include information about:\n• Plant variety and characteristics\n• Growth habits and mature size\n• Flowering/fruiting timeline\n• Special features or benefits`}
              className={`
                w-full h-32 px-3 py-2 border rounded-md resize-none
                bg-input border-border text-foreground placeholder-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
                ${errors?.description ? 'border-error' : ''}
              `}
              required
            />
            {errors?.description && (
              <p className="text-error text-sm mt-1">{errors?.description}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Growing Instructions
            </label>
            <textarea
              value={data?.growingInstructions || ''}
              onChange={(e) => handleInputChange('growingInstructions', e?.target?.value)}
              placeholder={`Provide growing guidance:\n• Soil requirements\n• Sunlight needs\n• Watering schedule\n• Planting depth and spacing`}
              className="w-full h-28 px-3 py-2 border rounded-md resize-none bg-input border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Care Requirements
            </label>
            <textarea
              value={data?.careRequirements || ''}
              onChange={(e) => handleInputChange('careRequirements', e?.target?.value)}
              placeholder={`Share care tips:\n• Fertilization needs\n• Pruning requirements\n• Common pests/diseases\n• Seasonal care notes`}
              className="w-full h-28 px-3 py-2 border rounded-md resize-none bg-input border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Images" size={20} className="text-primary" />
          Additional Images
        </h3>
        
        {data?.additionalImages && data?.additionalImages?.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
            {data?.additionalImages?.map((image, index) => (
              <div key={image?.id} className="relative group">
                <div className="relative w-full h-24 rounded-lg overflow-hidden border border-border">
                  <Image
                    src={image?.preview}
                    alt={`Additional plant image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <div className="flex gap-2">
                      {index > 0 && (
                        <Button
                          variant="secondary"
                          size="xs"
                          onClick={() => reorderImages(index, index - 1)}
                          iconName="ChevronLeft"
                        />
                      )}
                      <Button
                        variant="destructive"
                        size="xs"
                        onClick={() => removeImage(image?.id)}
                        iconName="Trash2"
                      />
                      {index < data?.additionalImages?.length - 1 && (
                        <Button
                          variant="secondary"
                          size="xs"
                          onClick={() => reorderImages(index, index + 1)}
                          iconName="ChevronRight"
                        />
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1 truncate">
                  {image?.name}
                </p>
              </div>
            ))}
          </div>
        )}
        
        <div
          className={`
            relative border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200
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
            multiple
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <div className="space-y-3">
            <div className="w-12 h-12 mx-auto bg-muted rounded-full flex items-center justify-center">
              <Icon name="Plus" size={20} className="text-muted-foreground" />
            </div>
            
            <div>
              <p className="text-sm font-medium text-foreground">
                Add more images
              </p>
              <p className="text-xs text-muted-foreground">
                Show different angles, growth stages, or close-ups
              </p>
            </div>
          </div>
        </div>
        
        <p className="text-xs text-muted-foreground mt-2">
          Tip: Multiple images help buyers make informed decisions. Include photos of leaves, flowers, and overall plant structure.
        </p>
      </div>
    </div>
  );
};

export default DetailedDescriptionStep;