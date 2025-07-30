import LogoImage from '../assets/images/updated/QLogo.png';
import SignupImage from '../assets/images/updated/signup2.png';
import theme from '../constants/theme';

export const signupJson = {
  logo: {
    image: LogoImage,
    width: theme?.s170,
    height: theme?.s31,
  },
  leftImage: {
    image: SignupImage,
    height: theme?.s600,
    width: theme?.s600,
  },
  keyWordAndPhrases: {
    mainheading: 'Please fill form to signup.',
    login: 'Login',
    signup: 'SIGN UP',
    backToLogin: 'BACK TO LOGIN',
    copyright: 'Copyright © 2025 QUANTIQUE METADATA PRIVATE LIMITED',
  },
  declarations: [
    {
      id: 1,
      body: 'By providing us with your contact information, you agree to the terms of Privacy Policy and Terms of Service.',
      isRequired: true,
    },
    {
      id: 2,
      body: 'Keep me updated with news, insights and tips about InsureMO.',
      isRequired: true,
    },
  ],
  loginInputs: [
    {
      id: 1,
      placeholder: 'First Name',
      title: 'First Name',
      type: 'textField',
      variableName: 'firstname',
      validations: {
        fieldType: 'firstName',
        isRequired: true,
        isRequiredError: 'First Name is required',
        maxLength: 25,
        maxLengthError: 'Name cannot exceed 25 characters',
        errorMessages: { invalid: 'Please enter valid First Name.' },
      },
    },
    {
      id: 2,
      placeholder: 'Last Name',
      title: 'Last Name',
      type: 'textField',
      variableName: 'lastname',
      validations: {
        fieldType: 'lastName',
        isRequired: true,
        isRequiredError: 'Last Name is required',
        maxLength: 25,
        maxLengthError: 'Name cannot exceed 25 characters',
        errorMessages: { invalid: 'Please enter valid Last Name.' },
      },
    },
    {
      id: 3,
      placeholder: 'Enter Email',
      title: 'Email',
      type: 'textField',
      variableName: 'email',
      validations: {
        fieldType: 'email',
        isRequired: true,
        isRequiredError: 'Email is required*',
      },
    },
    {
      id: 4,
      placeholder: 'Enter Company Name',
      title: 'Company Name',
      type: 'textField',
      variableName: 'companyName',
      validations: {
        fieldType: 'name',
        type: 'corporate',
        isRequired: true,
        isRequiredError: 'Company Name is required*',
      },
    },
    {
      id: 5,
      placeholder: 'Select Company Type',
      title: 'Company Type',
      type: 'reactSelect',
      variableName: 'companyType',
      validations: {
        isRequired: true,
        isRequiredError: 'Company Type is required*',
      },
      options: [
        { id: 1, label: 'Insurer', value: 1 },
        { id: 2, label: 'Channel', value: 2 },
        { id: 3, label: 'Insurtech', value: 3 },
        { id: 4, label: 'ISV', value: 4 },
        { id: 5, label: 'Other', value: 5 },
      ],
    },
  ],
};
