import React from 'react';

type StepperProps = {
  steps: string[];
  currentStep: number;
};

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="flex-1">
            <div className="relative flex items-center justify-center">
              <div className={index < currentStep ? "bg-blue-500" : "bg-gray-300"} 
                   className="w-8 h-8 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">{index + 1}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-full border-t-2 border-gray-300"></div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
