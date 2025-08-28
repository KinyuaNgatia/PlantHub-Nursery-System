import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FormNavigation = ({ 
  currentStep, 
  totalSteps, 
  onPrevious, 
  onNext, 
  onSaveDraft, 
  onSubmit, 
  isSubmitting, 
  isDraftSaving,
  hasUnsavedChanges 
}) => {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="sticky bottom-0 bg-background border-t border-border p-4 mt-8">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={onSaveDraft}
            disabled={isDraftSaving}
            loading={isDraftSaving}
            iconName="Save"
            iconPosition="left"
            className="hidden sm:flex"
          >
            Save Draft
          </Button>
          
          {hasUnsavedChanges && (
            <div className="flex items-center gap-2 text-warning text-sm">
              <Icon name="AlertCircle" size={16} />
              <span className="hidden sm:inline">Unsaved changes</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!isFirstStep && (
            <Button
              variant="outline"
              onClick={onPrevious}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
          )}
          
          {isLastStep ? (
            <Button
              variant="default"
              onClick={onSubmit}
              disabled={isSubmitting}
              loading={isSubmitting}
              iconName="Send"
              iconPosition="right"
            >
              Submit for Review
            </Button>
          ) : (
            <Button
              variant="default"
              onClick={onNext}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next Step
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormNavigation;