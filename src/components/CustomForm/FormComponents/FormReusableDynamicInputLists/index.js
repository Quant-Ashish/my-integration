/* eslint-disable no-nested-ternary */
import React from 'react';
import PropTypes from 'prop-types';

// import FormDateInput from '../FormDateInput';
// import FormDropDown from "../FormDropDown";
// import FormPhoneNumberField from '../FormPhoneNumberField';
import FormRadioButtonGroup from '../FormRadioButtonGroup';
import FormTextField from '../FormTextField';
// import FormTextFieldWithDropdown from '../FormTextFieldWithDropdown';
import FormUploadFile from '../FormUploadFile';
import FormOTPInput from '../FormOTPInput';
import FormReactSelect from '../FormReactSelect';
// import FormMonthAndYear from '../FormMonthAndYear';
import FormSwitch from '../FormSwitch';
import FormTextFieldMultiLine from '../FormTextFieldMultiLine';

const FormReusableDynamicInputLists = ({
  key = '',
  control,
  register,
  errors,
  setValue,
  getValues,
  getFieldState,
  variableName = '',
  label = '',
  placeholder = '',
  selectedInputDetails = null,
  containerClass = 'col-12 col-lg-6 py-2',
  fullContainerClass = 'col-12 col-lg-12 py-2',
  validations = {},
  digitNumber = 6,
  isEditClicked,
  fileName,
  isMulti,
  onClickOrChangeItem = () => {},
  // onSelectDate = () => {},
  onSelectUploadFile = () => {},
  onChangeTextField = () => {},
  // manualDateSelectedList = [],
  onEnterClick = () => {},
  labelNameStyle = {},
}) => {
  const inputFieldType = (selectedType) => {
    if (selectedType === 'multiTextField') {
      return (
        <FormTextFieldMultiLine
          key={key}
          labelNameStyle={labelNameStyle}
          rows={selectedInputDetails?.rowSize}
          cols={selectedInputDetails?.columnSize}
          inputType={
            // eslint-disable-next-line no-nested-ternary
            selectedInputDetails?.type === 'password'
              ? 'password'
              : selectedInputDetails?.type === 'email'
                ? 'email'
                : 'text'
          }
          validations={validations}
          control={control}
          setValue={setValue}
          register={register}
          errors={errors}
          // errorKeysList={errorKeysList}
          variableName={variableName}
          label={label || selectedInputDetails?.title}
          value={selectedInputDetails?.value}
          placeholder={placeholder || selectedInputDetails?.placeholder}
          belowText={selectedInputDetails?.note}
          isDisabled={selectedInputDetails?.isDisabled}
          onChangeTextField={onChangeTextField}
          onEnterClick={onEnterClick}
        />
      );
    }
    if (
      selectedType === 'textField'
      || selectedType === 'password'
      || selectedType === 'email'
      || selectedType === 'number'
    ) {
      return (
        <FormTextField
          key={key}
          labelNameStyle={labelNameStyle}
          inputType={
            selectedInputDetails?.type === 'password'
              ? 'password'
              : selectedInputDetails?.type === 'number'
                ? 'number'
                : selectedInputDetails?.type === 'email'
                  ? 'email'
                  : 'text'
          }
          validations={validations}
          control={control}
          setValue={setValue}
          register={register}
          errors={errors}
          // errorKeysList={errorKeysList}
          variableName={variableName}
          label={label || selectedInputDetails?.title}
          value={selectedInputDetails?.value}
          placeholder={placeholder || selectedInputDetails?.placeholder}
          belowText={selectedInputDetails?.note}
          isDisabled={selectedInputDetails?.isDisabled}
          onChangeTextField={onChangeTextField}
          onEnterClick={onEnterClick}
        />
      );
    }
    if (selectedType === 'dropdown' || selectedType === 'reactSelect') {
      return (
        <FormReactSelect
          key={key}
          labelNameStyle={labelNameStyle}
          validations={validations}
          control={control}
          isMulti={isMulti}
          setValue={setValue}
          getValues={getValues}
          register={register}
          errors={errors}
          variableName={variableName}
          isDisabled={selectedInputDetails?.isDisabled}
          label={selectedInputDetails?.title}
          placeholder={selectedInputDetails?.placeholder}
          belowText={selectedInputDetails?.note}
          options={selectedInputDetails?.options || []}
          onClickOrChangeItem={onClickOrChangeItem}
        />
      );
    }

    // if (
    //   selectedType === 'monthField'
    //   || selectedType === 'yearField'
    //   || selectedType === 'monthAndYearField'
    // ) {
    //   return (
    //     <FormMonthAndYear
    //       labelNameStyle={labelNameStyle}
    //       validations={validations}
    //       showMonthOnly={selectedInputDetails?.type === 'monthField'}
    //       showYearOnly={selectedInputDetails?.type === 'yearField'}
    //       showMonthAndYear={selectedInputDetails?.type === 'monthAndYearField'}
    //       control={control}
    //       getValues={getValues}
    //       setValue={setValue}
    //       errors={errors}
    //       variableName={variableName}
    //       icon={selectedInputDetails?.icon}
    //       label={selectedInputDetails?.title}
    //       placeholder={selectedInputDetails?.placeholder}
    //       belowText={selectedInputDetails?.note}
    //       manualDateSelectedList={manualDateSelectedList}
    //       onSelectDate={onSelectDate}
    //     />
    //   );
    // }
    if (selectedType === 'radioButton') {
      return (
        <FormRadioButtonGroup
          key={key}
          labelNameStyle={labelNameStyle}
          validations={validations}
          control={control}
          register={register}
          errors={errors}
          getValues={getValues}
          setValue={setValue}
          getFieldState={getFieldState}
          variableName={variableName}
          label={label || selectedInputDetails?.title}
          isDisabled={selectedInputDetails?.isDisabled}
          options={selectedInputDetails?.options || []}
          onChangeHandler={onClickOrChangeItem}
        />
      );
    }
    if (selectedType === 'uploadFile') {
      return (
        <FormUploadFile
          key={key}
          labelNameStyle={labelNameStyle}
          validations={validations}
          control={control}
          register={register}
          errors={errors}
          getValues={getValues}
          isEditClicked={isEditClicked}
          setValue={setValue}
          getFieldState={getFieldState}
          variableName={variableName}
          label={selectedInputDetails?.title}
          isDisabled={selectedInputDetails?.isDisabled}
          options={selectedInputDetails?.options || []}
          onSelectUploadFile={onSelectUploadFile}
          fileName={fileName}
          acceptedExtensions={selectedInputDetails?.acceptedExtensions}
        />
      );
    }

    if (selectedType === 'otp') {
      return (
        <FormOTPInput
          key={key}
          labelNameStyle={labelNameStyle}
          validations={validations}
          control={control}
          setValue={setValue}
          register={register}
          errors={errors}
          getValues={getValues}
          getFieldState={getFieldState}
          variableName={variableName}
          digitNumber={digitNumber}
          label={selectedInputDetails?.title}
          isDisabled={selectedInputDetails?.isDisabled}
          options={selectedInputDetails?.options || []}
        />
      );
    }
    if (selectedType === 'switch') {
      return (
        <FormSwitch
          key={key}
          labelNameStyle={labelNameStyle}
          validations={validations}
          control={control}
          setValue={setValue}
          register={register}
          errors={errors}
          getValues={getValues}
          getFieldState={getFieldState}
          variableName={variableName}
          digitNumber={digitNumber}
          label={selectedInputDetails?.title}
          isToggle={selectedInputDetails?.isChecked}
          isDisabled={selectedInputDetails?.isDisabled}
          options={selectedInputDetails?.options || []}
        />
      );
    }
    return <dir />;
  };

  return (
    <div
      key={key}
      className={
        selectedInputDetails?.type === 'uploadFile'
          ? fullContainerClass
          : containerClass
      }
    >
      {inputFieldType(selectedInputDetails?.type)}
    </div>
  );
};

/* eslint-disable react/forbid-prop-types */
FormReusableDynamicInputLists.propTypes = {
  control: PropTypes.node.isRequired,
  register: PropTypes.node.isRequired,
  errors: PropTypes.object,
  setValue: PropTypes.node.isRequired,
  getValues: PropTypes.node.isRequired,
  getFieldState: PropTypes.node.isRequired,
  variableName: PropTypes.string,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  selectedInputDetails: PropTypes.object,
  containerClass: PropTypes.string,
  fullContainerClass: PropTypes.string,
  validations: PropTypes.object,
  digitNumber: PropTypes.number,
  isEditClicked: PropTypes.bool,
  fileName: PropTypes.string,
  onClickOrChangeItem: PropTypes.func,
  // onSelectDate: PropTypes.func,
  onSelectUploadFile: PropTypes.func,
  onChangeTextField: PropTypes.func,
  // manualDateSelectedList: PropTypes.array,
  onEnterClick: PropTypes.func,
  labelNameStyle: PropTypes.object,
  isMulti: PropTypes.bool,
  key: PropTypes.number,
};

FormReusableDynamicInputLists.defaultProps = {
  errors: null,
  variableName: '',
  label: '',
  placeholder: '',
  selectedInputDetails: null,
  containerClass: 'col-12 col-lg-6 py-2',
  fullContainerClass: 'col-12 col-lg-12 py-2',
  validations: {},
  digitNumber: 6,
  isEditClicked: false,
  fileName: '',
  onClickOrChangeItem: () => {},
  // onSelectDate: () => {},
  onSelectUploadFile: () => {},
  onChangeTextField: () => {},
  // manualDateSelectedList: [],
  onEnterClick: () => {},
  labelNameStyle: {},
  isMulti: false,
  key: '',
};

export default FormReusableDynamicInputLists;
