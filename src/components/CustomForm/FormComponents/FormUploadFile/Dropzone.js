/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { useDropzone } from 'react-dropzone';
import PropTypes from 'prop-types';
import SuccessIcon from '../../../../assets/icons/fileuploadsuccess.svg';
import FailedIcon from '../../../../assets/icons/fileuploadfailed.svg';
import UploadIcon from '../../../../assets/icons/Upload.svg';
import { convertFileToBase64 } from '../../../../helpers/commonValue';

const Dropzone = ({
  multiple,
  onChange = () => {},
  acceptedExtensions = {
    'image/jpeg': ['.jpeg', '.jpg'],
    'application/pdf': ['.pdf'],
  },
  isDisabled = false,
  maxFileSize = 4194304,
  variableName,
  onSelectUploadFile = () => {},
  setValue,
  setUploadSuccess,
  setErrorMessage,
  setFileMessage,
  errorMessage,
  uploadSuccess,
  errorOnFileTooLarge = 'Error: File should not be larger than 4mb.',
  errorForInvalidFileType = 'Error: Only .jpg, .jpeg and .pdf file extensions are allowed.',
  fileName,
  isEditClicked,
  supportedExtension,
}) => {
  const {
    getRootProps, getInputProps, isFocused, isDragAccept, isDragReject,
  } = useDropzone({
    accept: acceptedExtensions,
    disabled: isDisabled,
    maxSize: maxFileSize,
    multiple,
    onDrop: (accepted, rejections) => {
      accepted.forEach(async (file) => {
        // eslint-disable-next-line no-unused-vars
        const base64 = await convertFileToBase64(file);
        // Use base64 if needed (e.g., preview, API)
        setFileMessage(
          `${file.name} - ${(file.size / 1024 / 1024).toFixed(2)} mb`,
        );
        setValue(variableName, file);
        onSelectUploadFile(file, variableName);
        setUploadSuccess(true);
        setErrorMessage('');
      });

      if (rejections.length > 0) {
        setUploadSuccess(false);
        rejections.forEach(({ errors }) => {
          errors.forEach((err) => {
            if (err.code === 'file-too-large') setErrorMessage(errorOnFileTooLarge);
            if (err.code === 'file-invalid-type') setErrorMessage(errorForInvalidFileType);
          });
        });
      }
    },
  });

  let statusClass = 'initial';
  let iconToShow = UploadIcon;

  if (uploadSuccess) {
    statusClass = 'success';
    iconToShow = SuccessIcon;
  } else if (errorMessage) {
    statusClass = 'failed';
    iconToShow = FailedIcon;
  }

  const renderUploadMessage = () => {
    if (uploadSuccess) {
      return (
        <span className="click-upload" style={{ color: 'rgba(88, 205, 114, 1)' }}>
          Your file is selected!
        </span>
      );
    }

    if (errorMessage) {
      return (
        <span className="click-upload" style={{ color: '#db897e' }}>
          {errorMessage}
        </span>
      );
    }

    return (
      <>
        <span className="click-upload" style={{ color: '#999' }}>
          Click to Upload
        </span>
        <span className="d-and-d">or drag and drop</span>
      </>
    );
  };

  // Inside your return:
    <div className="d-flex flex-column justify-content-center align-items-center gap-2">
      {renderUploadMessage()}
      {/* ...other content */}
    </div>;

    return (
      <div
        className={`col-12 ${statusClass} d-flex justify-content-center align-items-center flex-column fileuploadcontainer`}
        {...getRootProps({ isFocused, isDragAccept, isDragReject })}
      >
        <input {...getInputProps({ onChange })} />
        <div className="iconContainer d-flex justify-content-center align-items-center">
          <img
            src={iconToShow}
            className="img-responsive img-fluid"
            alt="Upload Icon"
          />
        </div>
        <div className="d-flex flex-column justify-content-center align-items-center gap-2">
          {renderUploadMessage()}
          <div className="max-file text-center">
            <span>
              Max. File Size:
              {' '}
              {(maxFileSize / 1024 / 1024).toFixed(2)}
              {' '}
              mb
            </span>
            <br />
            <span className="support">
              Supported Extension:
              {' '}
              {supportedExtension}
            </span>
          </div>
          {isEditClicked && !uploadSuccess && (
          <p className="support">
            You have previously uploaded file
            {' '}
            {fileName}
          </p>
          )}
        </div>
      </div>
    );
};

Dropzone.propTypes = {
  multiple: PropTypes.bool.isRequired,
  onChange: PropTypes.func,
  acceptedExtensions: PropTypes.objectOf(PropTypes.arrayOf(PropTypes.string)),
  isDisabled: PropTypes.bool,
  maxFileSize: PropTypes.number,
  variableName: PropTypes.string.isRequired,
  onSelectUploadFile: PropTypes.func,
  setValue: PropTypes.func.isRequired,
  setUploadSuccess: PropTypes.func.isRequired,
  setErrorMessage: PropTypes.func.isRequired,
  setFileMessage: PropTypes.func.isRequired,
  errorMessage: PropTypes.string.isRequired,
  uploadSuccess: PropTypes.bool.isRequired,
  errorOnFileTooLarge: PropTypes.string,
  errorForInvalidFileType: PropTypes.string,
  fileName: PropTypes.string.isRequired,
  isEditClicked: PropTypes.bool.isRequired,
  supportedExtension: PropTypes.string.isRequired,
};

Dropzone.defaultProps = {
  acceptedExtensions: {
    'image/jpeg': ['.jpeg', '.jpg'],
    'application/pdf': ['.pdf'],
  },
  onChange: () => {},
  isDisabled: false,
  maxFileSize: 4194304,
  errorOnFileTooLarge: 'Error: File should not be larger than 4mb.',
  errorForInvalidFileType:
    'Error: Only .jpg, .jpeg and .pdf file extensions are allowed.',
  onSelectUploadFile: () => {},
};

export default Dropzone;
