import React from 'react';
import PropTypes from 'prop-types';
import OtpInput from 'react-otp-input';

import useLogic from './Logic';

import './customOtpInput.scss';

const CustomOtpInput = ({
  isMFA = false,
  otpTimer = 60,
  otp = '',
  handleOnResendOtp = () => {},
  handleOtpChange = () => {},
  digitNumber = 6,
}) => {
  const { timer, handleResendOtp, formatTime } = useLogic(otpTimer);

  return (
    <div className="mainOtpContainer py-5">
      <div className="custom-otp-container">
        <OtpInput
          value={otp}
          onChange={handleOtpChange}
          numInputs={digitNumber}
          renderSeparator={() => {}}
          renderInput={(props) => (
            <div className="custom-otp-input">
              <div className="inputStyle justify-space-between">
                <input
                  // eslint-disable-next-line react/jsx-props-no-spreading
                  {...props}
                  inputMode="numeric" // Shows numeric keyboard on mobile
                  pattern="[0-9]*" // HTML5 pattern for numeric input
                  className="input"
                  onKeyDown={(e) => {
                    if (
                      [46, 8, 9, 27, 13, 110, 190].includes(e.keyCode)
                      // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
                      || (e.keyCode === 65 && e.ctrlKey === true)
                      || (e.keyCode === 67 && e.ctrlKey === true)
                      || (e.keyCode === 86 && e.ctrlKey === true)
                      || (e.keyCode === 88 && e.ctrlKey === true)
                      // Allow: home, end, left, right
                      || (e.keyCode >= 35 && e.keyCode <= 39)
                    ) {
                      return;
                    }
                    // Prevent if not a number
                    if (
                      (e.shiftKey || e.keyCode < 48 || e.keyCode > 57)
                      && (e.keyCode < 96 || e.keyCode > 105)
                    ) {
                      e.preventDefault();
                    }
                  }}
                  // Paste validation
                  onPaste={(e) => {
                    const pasteData = e.clipboardData.getData('text/plain');
                    if (!/^\d+$/.test(pasteData)) {
                      e.preventDefault();
                    }
                  }}
                />
              </div>
            </div>
          )}
        />
      </div>
      {isMFA ? (
        <div />
      ) : (
        <div className="px-4 mt-3 d-flex justify-content-between align-items-center  ">
          <div
            role="button"
            tabIndex="0"
            className={`${
              timer > 0 ? 'resendOtpTextDisabled' : 'resendOtpText'
            }`}
            onClick={() => handleResendOtp(handleOnResendOtp)}
            onKeyDown={() => {}}
          >
            Resend OTP
          </div>
          {timer > 0 ? (
            <div className="otpTimer">{formatTime(timer)}</div>
          ) : (
            <div />
          )}
        </div>
      )}
    </div>
  );
};

CustomOtpInput.propTypes = {
  isMFA: PropTypes.bool,
  otpTimer: PropTypes.number,
  otp: PropTypes.string,
  handleOnResendOtp: PropTypes.func,
  handleOtpChange: PropTypes.func,
  digitNumber: PropTypes.number,
};

CustomOtpInput.defaultProps = {
  isMFA: false,
  otpTimer: 30,
  otp: '',
  handleOnResendOtp: () => {},
  handleOtpChange: () => {},
  digitNumber: 6,
};

export default CustomOtpInput;
