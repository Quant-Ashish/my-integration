import LogoImage from '../assets/images/updated/QLogo.png';
import LoginImage from '../assets/images/updated/login2.png';
import theme from '../constants/theme';

export const loginJson = {
  logo: {
    image: LogoImage,
    width: theme?.s170,
    height: theme?.s31,
  },
  leftImage: {
    image: LoginImage,
    height: theme?.s600,
    width: theme?.s600,
  },
  keyWordAndPhrases: {
    mainheading: 'Welcome, Please Login',
    signin: 'SIGN IN',
    signup: 'SIGN UP',
    copyright: 'Copyright © 2025 QUANTIQUE METADATA PRIVATE LIMITED',
  },
  loginInputs: [
    {
      id: 1,
      placeholder: 'Enter Username',
      title: 'Username',
      type: 'textField',
      variableName: 'username',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Username is required*',
        maxLength: 50,
        maxLengthError: 'Max 50 characters are allowed',
      },
    },
    {
      id: 2,
      mainTitle: 'Please Enter Password',
      body: '',
      placeholder: 'Enter Password',
      title: 'Password',
      type: 'password',
      variableName: 'password',
      validations: {
        fieldType: 'string',
        // regex: '',
        // isRequired: true,
        // isRequiredError: 'Password is required*',
        // maxLength: 12,
        // maxLengthError: 'Max 12 characters are allowed',
        // minLength: 6,
        // minLengthError: 'Min 6 characters are required',
        // isNumeric: false,
      },
    },
  ],
};
