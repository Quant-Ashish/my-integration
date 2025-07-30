/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';

import CustomButton from '../../../../../components/CustomButton';
import CustomForm from '../../../../../components/CustomForm';
import FormReusableDynamicInputLists from '../../../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';

const IntegrationType = ({
  formDetails = {},
  errors,
  handleSubmit,
  onSubmit = () => {},
  control,
  register,
  setValue,
  getValues,
  getFieldState,
}) => (
  <div className="container">
    <div className="row formcontainer">
      <CustomForm
        customClass="row"
        errors={errors}
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="col-12 titleText">
          {formDetails?.keyWords?.mainLine || ''}
        </div>
        <div className="col-12 mt-4">
          {(formDetails?.inputList || [])?.map((field) => (
            <div key={field?.id} className="col-12 py-2 w-100">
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
                fullContainerClass="col-12"
                containerClass="col-12"
                isMulti={field?.isMulti}
              />
            </div>
          ))}
        </div>
        <div className="mt-3 d-flex justify-content-between col-12">
          <CustomButton
            isSubmit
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

IntegrationType.propTypes = {
  formDetails: PropTypes.shape({
    keyWords: PropTypes.object,
    inputList: PropTypes.array,
  }),
  errors: PropTypes.object.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  control: PropTypes.object.isRequired,
  register: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired,
  getValues: PropTypes.func.isRequired,
  getFieldState: PropTypes.func.isRequired,
};

IntegrationType.defaultProps = {
  formDetails: {},
  onSubmit: () => {},
};

export default IntegrationType;
