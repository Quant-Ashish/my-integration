import React from 'react';

import { mfaAndLogin } from '../../../json/mfaAndOtp';
import { ROUTES } from '../../../routes/routes';
import CustomButton from '../../../components/CustomButton';
import CustomOtpInput from '../../../components/CustomOtpInput';
import useLogic from './Logic';

import './mfaAndOtp.scss';
// import { a256 } from '../../helpers/commonValue';

const MfaAndOtp = () => {
  const selectedRoute = window.location.pathname;
  const {
    selectedOtp,
    selectedQr,
    handleOnSendOtp,
    handleOnOTPChange,
    handleOnVerify,
    selectedMessage,
    descrypted,
  } = useLogic(selectedRoute);

  return (
    <div className="full-height-wrapper">
      <div className="startingHeader">
        <div className="ps-4 d-flex align-items-center h-100">
          <a className="" href="/">
            <img
              src={mfaAndLogin?.logo?.image}
              alt="logoImage"
              width={mfaAndLogin?.logo?.width}
              height={mfaAndLogin?.logo?.height}
            />
          </a>
        </div>
      </div>
      <div className="main-content container w-100 mb-2 h-100 customMainContainer ">
        <div className="row mfaContainer d-flex d-flex justify-content-center align-items-center">
          <div className="justify-content-end messagediv">
            <div className="d-flex  justify-content-center align-items-center primaryPageTitle mt-4 ">
              {selectedMessage}
            </div>
          </div>
          {selectedRoute === ROUTES?.mfa && descrypted === false ? (
            <div className="col-12 col-lg-6  d-flex justify-content-center align-items-center">
              <div className="qrContainer d-flex justify-content-center align-items-center">
                <img
                  src={selectedQr}
                  alt="qr-code"
                  className="imageResp"
                  width={mfaAndLogin?.leftQRImage?.width}
                  height={mfaAndLogin?.leftQRImage?.height}
                />
              </div>
            </div>
          ) : (
            <div className="col-12 col-lg-6 mt-1 d-flex justify-content-center align-item-center">
              <img
                src={mfaAndLogin?.leftImage?.image}
                alt="key-lock"
                className="imageResp"
                width={mfaAndLogin?.leftImage?.width}
                height={mfaAndLogin?.leftImage?.height}
              />
            </div>
          )}
          <div className="col-12 col-lg-6 mt-3 ">
            <div className="mfaInputsContainer p-5">
              <div className="mfaHeading mb-3">
                {selectedRoute === ROUTES?.mfa
                  ? mfaAndLogin?.keyWordAndPhrases?.mainheadingMfa || ''
                  : mfaAndLogin?.keyWordAndPhrases?.mainheadingOtp || ''}
              </div>
              <div>
                <CustomOtpInput
                  isMFA={selectedRoute === ROUTES?.mfa}
                  otp={selectedOtp}
                  handleOnResendOtp={handleOnSendOtp}
                  handleOtpChange={handleOnOTPChange}
                />
                <div className="mt-4 col-12">
                  <div className="col-12">
                    <CustomButton
                      isFilled
                      title={mfaAndLogin?.keyWordAndPhrases?.verify || ''}
                      buttonStyle={{ width: '100%' }}
                      onClick={handleOnVerify}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pageFooter d-flex align-items-center justify-content-center">
        {mfaAndLogin?.keyWordAndPhrases?.copyright || ''}
      </div>
    </div>
  );
};

export default MfaAndOtp;
