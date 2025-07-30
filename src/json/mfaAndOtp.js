import LogoImage from '../assets/images/updated/QLogo.png';
import OTP from '../assets/images/updated/otp.png';
import QR from '../assets/images/updated/QR.png';
import theme from '../constants/theme';

export const mfaAndLogin = {
  logo: {
    image: LogoImage,
    width: theme?.s170,
    height: theme?.s31,
  },
  leftImage: {
    image: OTP,
    height: theme?.s600,
    width: theme?.s600,
  },
  leftQRImage: {
    image: QR,
    height: theme?.s400,
    width: theme?.s400,
  },
  keyWordAndPhrases: {
    mainheadingOtp: 'Please enter OTP',
    mainheadingMfa: 'Please enter MFA Code',
    subHeading:
      'Enter OTP (One Time Password) that has been sent on your mobile number 9920****42',
    verify: 'Verify',
    copyright: 'Copyright © 2025 QUANTIQUE METADATA PRIVATE LIMITED',
  },
};
