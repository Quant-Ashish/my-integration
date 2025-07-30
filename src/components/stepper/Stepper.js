import React from 'react';
import PropTypes from 'prop-types';
import './Stepper.scss';
import CheckIcon from '../../assets/icons/check.svg';

const steps = [
  'Tenant Details',
  'Contact Person Details',
  'Currency & Region Details',
  'Set User Hierarchy Details',
  'Configuration Details',
];

const Stepper = ({ activeStep, setActiveStep }) => (
  <div className="d-flex flex-wrap justify-start p-3 gap-4 steppercontainer">
    {steps.map((label, index) => {
      const isCompleted = index <= activeStep;

      return (
        <div
         // key={index}
          role="button"
          tabIndex={0}
         // onClick={() => setActiveStep(index)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setActiveStep(index);
            }
          }}
          className="d-flex align-items-center gap-3 cursor-pointer outline-none"
        >
          <div
            className={`step-icon-wrapper ${isCompleted ? 'bg-active' : 'bg-inactive'}`}
          >
            <img src={CheckIcon} alt="checkicon" className="step-icon p-2" />
          </div>
          <span className={`stepperlabel ${isCompleted ? 'text-active' : 'text-inactive'}`}>
            {label}
          </span>
        </div>
      );
    })}
  </div>
);

Stepper.propTypes = {
  activeStep: PropTypes.number.isRequired,
  setActiveStep: PropTypes.func.isRequired,
};

export default Stepper;
