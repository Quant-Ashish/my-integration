/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';

import CustomButton from '../../../../components/CustomButton';
import CustomForm from '../../../../components/CustomForm';
import FormReusableDynamicInputLists from '../../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';

const CreateIntegration = ({
  formList = [],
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
        {(formList || [])?.map((field) => (
          <FormReusableDynamicInputLists
            // key={index}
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
            containerClass="col-12 py-2"
            isMulti={field?.isMulti}
          />
        ))}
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

CreateIntegration.propTypes = {
  formList: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      placeholder: PropTypes.string,
      title: PropTypes.string,
      type: PropTypes.string.isRequired,
      variableName: PropTypes.string.isRequired,
      validations: PropTypes.object,
    }),
  ),
  errors: PropTypes.object.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  control: PropTypes.object.isRequired,
  register: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired,
  getValues: PropTypes.func.isRequired,
  getFieldState: PropTypes.func.isRequired,
};

CreateIntegration.defaultProps = {
  formList: [],
  onSubmit: () => {},
};

export default CreateIntegration;
