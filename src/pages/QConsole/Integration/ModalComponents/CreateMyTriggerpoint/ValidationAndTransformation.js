/* eslint-disable react/forbid-prop-types */
import React from 'react';
import styled, { keyframes } from 'styled-components';
import PropTypes from 'prop-types';

import CustomButton from '../../../../../components/CustomButton';
import CustomForm from '../../../../../components/CustomForm';
import FormReusableDynamicInputLists from '../../../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';
import AddButton from '../../../../../components/AddButton';

const validationAndTransformationJson = {
  keyWords: {
    mainLine:
      'Base on your input, we generate the following user journey for your integration. You can click on each box in the below chart to complete the data validation, data transformation. Once you finish the configuration, click Next.',
  },
};

const ValidationAndTransformation = ({
  handleOnAddMoreAPIsButton = () => {},
  handleOnDeleteAPIButton = () => {},
  apisConfiguration = [],
  control,
  register,
  errors,
  getValues,
  getFieldState,
  setValue,
  // payload,
  handleSubmit,
  onSubmit,
}) => (
  <div className="container">
    <div className="primaryPageTitle">
      {validationAndTransformationJson?.keyWords?.mainLine || ''}
    </div>
    <div className="mt-5">
      <CustomForm
        customClass="row"
        errors={errors}
        onSubmit={handleSubmit(onSubmit)}
      >
        {(apisConfiguration || []).map((selectedApiDetails) => (
          <FormCard key={selectedApiDetails?.id}>
            <div className="row">
              <div className="col-12 d-flex justify-content-between">
                <div className="col-5 titleText mb-3">
                  {`${selectedApiDetails?.targetApiName || ''} (${
                    selectedApiDetails?.sequence || 0
                  })`}
                </div>
                <div className="col-6 col-lg-3 d-flex justify-content-between">
                  <CustomButton
                    // isSubmit
                    //   isFilled
                    title="Edit"
                    buttonStyle={{ width: '45%' }}
                  />
                  <CustomButton
                    isSubmit
                    isFilled
                    title="Delete"
                    buttonStyle={{ width: '45%' }}
                    onClick={() => handleOnDeleteAPIButton(selectedApiDetails?.id)}
                  />
                </div>
              </div>
              <div />
              {(selectedApiDetails?.inputList || [])?.map((field) => {
                if (field?.type) {
                  return (
                    <div key={field?.id} className="col-12 col-lg-6 py-2">
                      <FormReusableDynamicInputLists
                        control={control}
                        register={register}
                        errors={errors}
                        setValue={setValue}
                        getValues={getValues}
                        getFieldState={getFieldState}
                        selectedInputDetails={field}
                        variableName={field.variableName}
                        validations={field.validations}
                        containerClass="col-12"
                        isMulti={field?.isMulti}
                      />
                    </div>
                  );
                }
                return <div key={field?.id} />;
              })}
            </div>
          </FormCard>
        ))}
        <div className="mt-3">
          <AddButton title="API" onClick={handleOnAddMoreAPIsButton} />
        </div>
        <div className="mt-5 d-flex justify-content-between col-12">
          <CustomButton
            // isSubmit
            //   isFilled
            title="Save"
            buttonStyle={{ width: '45%' }}
          />
          <CustomButton
            isSubmit
            isFilled
            title="Next"
            buttonStyle={{ width: '45%' }}
          />
        </div>
      </CustomForm>
    </div>
  </div>
);

ValidationAndTransformation.propTypes = {
  handleOnAddMoreAPIsButton: PropTypes?.func,
  handleOnDeleteAPIButton: PropTypes?.func,
  apisConfiguration: PropTypes?.array,
  errors: PropTypes.object.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  control: PropTypes.object.isRequired,
  register: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired,
  getValues: PropTypes.func.isRequired,
  getFieldState: PropTypes.func.isRequired,
};

ValidationAndTransformation.defaultProps = {
  handleOnAddMoreAPIsButton: () => {},
  handleOnDeleteAPIButton: () => {},
  apisConfiguration: [],
  onSubmit: () => {},
};

const FormCard = styled.div`
  border-radius: 10px;
  padding: 30px;
  box-shadow: rgba(0, 0, 0, 0.2) 0 3px 5px -1px,
    rgba(0, 0, 0, 0.14) 0 6px 10px 0, rgba(0, 0, 0, 0.12) 0 1px 18px 0;
  margin: 15px 0;
`;

// Floating animation
const float = keyframes`
  0% { transform: translateY(0px) rotateY(0deg); }
  50% { transform: translateY(-10px) rotateY(5deg); }
  100% { transform: translateY(0px) rotateY(0deg); }
`;

// Shadow animation
const shadowPulse = keyframes`
  0% { box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3); }
  50% { box-shadow: 0 25px 30px rgba(0, 0, 0, 0.2); }
  100% { box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3); }
`;

export const Box3D = styled.div`
  background: linear-gradient(145deg, #b9b8b9ff, #b9b8b9ff);
  border-radius: 10px;
  padding: 30px;
  box-sizing: border-box;
  // color: white;

  /* 3D effect with perspective */
  // transform: perspective(1000px) rotateY(15deg) rotateX(5deg);
  transform-style: preserve-3d;

  /* Shadow and animation */
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3),
    /* Inner glow */ inset 0 0 20px rgba(255, 255, 255, 0.1),
    /* 3D edge effect */ 5px 5px 0 0 rgba(0, 0, 0, 0.1);

  transition: all 0.5s ease;
  animation: ${float} 6s ease-in-out infinite,
    ${shadowPulse} 6s ease-in-out infinite;

  &:hover {
    // transform: perspective(1000px) rotateY(5deg) rotateX(0deg) scale(1.02);
    animation: none;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4),
      inset 0 0 25px rgba(255, 255, 255, 0.15), 8px 8px 0 0 rgba(0, 0, 0, 0.15);
  }

  /* Optional pseudo-element for enhanced 3D effect */
  &::after {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    border-radius: 10px;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.1) 0%,
      rgba(255, 255, 255, 0) 50%,
      rgba(0, 0, 0, 0.1) 100%
    );
    transform: translateZ(-20px);
    pointer-events: none;
  }
`;

export default ValidationAndTransformation;
