import React, { useState } from 'react';
import Stepper from './Stepper';

type WizardProps = {
  steps: { title: string; content: React.ReactNode }[];
};

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps.map(step => step.title)} currentStep={currentStep} />
      <div className="mt-6">
        {steps[currentStep].content}
      </div>
      <div className="mt-4 flex justify-between">
        <button onClick={handlePrevious} disabled={currentStep === 0} className="btn btn-primary">
          Previous
        </button>
        <button onClick={handleNext} disabled={currentStep === steps.length - 1} className="btn btn-primary">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
