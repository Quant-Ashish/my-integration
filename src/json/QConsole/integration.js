export const inegrationForm = [
  {
    id: 1,
    placeholder: 'Enter Name',
    title: 'Name',
    type: 'textField',
    variableName: 'name',
    validations: {
      fieldType: 'string',
      isRequired: true,
      isRequiredError: 'Name is required',
      maxLength: 25,
      maxLengthError: 'Name cannot exceed 25 characters',
      errorMessages: { invalid: 'Please enter valid Name.' },
    },
  },
  {
    id: 2,
    placeholder: 'Enter Tag',
    title: 'Tag',
    type: 'textField',
    variableName: 'tag',
    validations: {
      fieldType: 'string',
      isRequired: false,
      isRequiredError: 'Tag is required',
      maxLength: 25,
      maxLengthError: 'Tag cannot exceed 25 characters',
      errorMessages: { invalid: 'Please enter valid Tag.' },
    },
  },
  {
    id: 3,
    placeholder: 'Enter Description',
    title: 'Description',
    type: 'multiTextField',
    variableName: 'description',
    validations: {
      fieldType: 'string',
      isRequired: false,
      isRequiredError: 'Description is required',
      maxLength: 100,
      maxLengthError: 'Description cannot exceed 100 characters',
      errorMessages: { invalid: 'Please enter valid Description.' },
    },
  },
];

export const questionForm = {
  keyWords: {
    mainLine:
      'Please answer the below questions so that propoer integration approach can be recommended for you.',
  },
  inputList: [
    {
      id: 1,
      title: 'What is the frequency of the interaction?',
      type: 'radioButton',
      variableName: 'interactionFrequency',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Real Time', isDisabled: false },
        { id: 2, title: 'Near Real Time', isDisabled: false },
      ],
    },
    {
      id: 2,
      title: 'What is the integration method?',
      type: 'radioButton',
      variableName: 'integrationMethod',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'API call', isDisabled: false },
        { id: 2, title: 'File transfer', isDisabled: true },
        { id: 3, title: 'Message', isDisabled: true },
      ],
    },
    {
      id: 3,
      title: 'Is multi-target and call method?',
      type: 'radioButton',
      variableName: 'isMultiTarget',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'No', isDisabled: false },
        { id: 2, title: 'Yes and sequential', isDisabled: false },
        { id: 3, title: 'Yes and parallel', isDisabled: false },
      ],
    },
    {
      id: 4,
      title:
        'If there are multiple target apis, do you need general Validation / Transformation?',
      type: 'radioButton',
      variableName: 'isValidationTransformationNeeded',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
    {
      id: 5,
      title: 'Need to open router for distribution?',
      type: 'radioButton',
      variableName: 'isRouteForDistribution',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
  ],
};

export const addTargetApiForm = {
  keyWords: {
    mainLine: 'Add Target Api Details',
    secondMainLine:
      'Please provide the necessary information in order to guide you complete the user journey of your integration.',
  },
  inputListOne: [
    {
      id: 1,
      placeholder: 'Enter Target API Name',
      title: 'Target API Name',
      type: 'textField',
      variableName: 'targetApiName',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Name is required',
        maxLength: 25,
        maxLengthError: 'Name cannot exceed 25 characters',
        errorMessages: { invalid: 'Please enter valid Name.' },
      },
    },
    {
      id: 2,
      placeholder: 'Enter Call Sequence',
      title: 'Call Sequence',
      type: 'number',
      variableName: 'callSequence',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Call Sequence is required',
        maxLength: 2,
        maxLengthError: 'Call Sequence cannot exceed 2 characters',
        errorMessages: { invalid: 'Please enter valid Call Sequence.' },
      },
    },
  ],
  inputListTwo: [
    {
      id: 1,
      title:
        'Do you need data validation upon the coming request before calling the target API?',
      type: 'radioButton',
      variableName: 'isDataValidation',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
    {
      id: 2,
      title:
        'Do you need transform the incoming request before calling the target API?',
      type: 'radioButton',
      variableName: 'isRequestTransformation',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
    {
      id: 3,
      title:
        'Do you need validate the return result of the target API before returning back to the source system?',
      type: 'radioButton',
      variableName: 'isValidateRetunResult',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
    {
      id: 4,
      title:
        'Do you need transform the return result of the target API before returning back to the source system?',
      type: 'radioButton',
      variableName: 'isTransformRetunResult',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
    {
      id: 5,
      title: 'Do you need Inbound Header Transformation?',
      type: 'radioButton',
      variableName: 'isInboundHeaderTransformation',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
    {
      id: 6,
      title: 'Do you need switch to manage the target API?',
      type: 'radioButton',
      variableName: 'isSwitchNeededForTargetAPI',
      validations: {
        isRequired: true,
        isRequiredError: 'Field is required',
      },
      options: [
        { id: 1, title: 'Yes', isDisabled: false },
        { id: 2, title: 'No', isDisabled: false },
      ],
    },
  ],
};
