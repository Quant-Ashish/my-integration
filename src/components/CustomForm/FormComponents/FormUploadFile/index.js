import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import Dropzone from './Dropzone';
import theme from '../../../../constants/theme';
import './formUploadfile.scss';

const FormUploadFile = ({
  key = '',
  label = '',
  control,
  setValue,
  variableName,
  errors,
  belowText = '',
  isEditClicked,
  fileName,
  validations = {},
  isMultipleFiles = false,
  isDisabled = false,
  acceptedExtensions = {
    'image/jpeg': ['.jpeg', '.jpg', '.png'],
    'application/pdf': ['.pdf'],
  },
  maxFileSize = 4194304,
  errorOnFileTooLarge = 'Error: File should not be larger than 4mb.',
  errorForInvalidFileType = 'Error: Only .jpg, .jpeg and .pdf file extensions are allowed.',
  onSelectUploadFile = () => {},
}) => {
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [fileMessage, setFileMessage] = useState('');

  const supportedExtension = () => Object?.values(acceptedExtensions).flat().join(', ');

  return (
    <div key={key} className="col-12">
      {label && (
        <div
          className="textFieldLabelContainer ms-2"
          style={{ fontFamily: theme?.pf || 'Roboto-Regular' }}
        >
          <span className="textFieldLabel">{label}</span>
          <span className="starSymbol mx-1">*</span>
        </div>
      )}

      <Controller
        name={variableName}
        control={control}
        defaultValue=""
        rules={{
          required: {
            value: validations?.isRequired,
            message: validations?.isRequiredError || 'This field is required*',
          },
        }}
        render={({ field: { onChange } }) => (
          <Dropzone
            multiple={isMultipleFiles}
            onChange={(e) => {
              const { files } = e.target;
              onChange(isMultipleFiles ? files : files?.[0] ?? null);
            }}
            acceptedExtensions={acceptedExtensions}
            isDisabled={isDisabled}
            maxFileSize={maxFileSize}
            variableName={variableName}
            onSelectUploadFile={onSelectUploadFile}
            setValue={setValue}
            setUploadSuccess={setUploadSuccess}
            setErrorMessage={setErrorMessage}
            setFileMessage={setFileMessage}
            uploadSuccess={uploadSuccess}
            errorMessage={errorMessage}
            errorOnFileTooLarge={errorOnFileTooLarge}
            errorForInvalidFileType={errorForInvalidFileType}
            fileName={fileName}
            isEditClicked={isEditClicked}
            supportedExtension={supportedExtension()}
          />
        )}
      />

      <ErrorMessage
        errors={errors}
        name={variableName}
        render={({ message }) => (
          <div
            className="errorText"
            style={{ fontFamily: theme?.pfm || 'Roboto-Medium' }}
          >
            {message}
          </div>
        )}
      />

      {belowText && (
        <div
          className="belowNoteText"
          style={{ fontFamily: theme?.pfm || 'Roboto-Medium' }}
        >
          {belowText}
        </div>
      )}
    </div>
  );
};

FormUploadFile.propTypes = {
  key: PropTypes.string,
  label: PropTypes.string,
  control: PropTypes.node.isRequired,
  variableName: PropTypes.string.isRequired,
  setValue: PropTypes.func.isRequired,
  errors: PropTypes.string,
  belowText: PropTypes.string,
  isEditClicked: PropTypes.bool.isRequired,
  fileName: PropTypes.string.isRequired,
  validations: PropTypes.shape({
    isRequired: PropTypes.bool,
    isRequiredError: PropTypes.string,
  }),
  isMultipleFiles: PropTypes.bool,
  isDisabled: PropTypes.bool,
  acceptedExtensions: PropTypes.objectOf(PropTypes.arrayOf(PropTypes.string)),
  maxFileSize: PropTypes.number,
  errorOnFileTooLarge: PropTypes.string,
  errorForInvalidFileType: PropTypes.string,
  onSelectUploadFile: PropTypes.func,
};

FormUploadFile.defaultProps = {
  key: '',
  label: '',
  belowText: '',
  errors: '',
  validations: {},
  isMultipleFiles: false,
  isDisabled: false,
  acceptedExtensions: {
    'image/jpeg': ['.jpeg', '.jpg'],
    'application/pdf': ['.pdf'],
  },
  maxFileSize: 4194304,
  errorOnFileTooLarge: 'Error: File should not be larger than 4mb.',
  errorForInvalidFileType:
    'Error: Only .jpg, .jpeg and .pdf file extensions are allowed.',
  onSelectUploadFile: () => {},
};

export default FormUploadFile;
