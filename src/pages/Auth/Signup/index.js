import React from 'react';

import { signupJson } from '../../../json/signup';
import CustomButton from '../../../components/CustomButton';
import CustomCheckBox from '../../../components/CustomCheckbox';
import CustomForm from '../../../components/CustomForm';
import FormReusableDynamicInputLists from '../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';
import useLogic from './Logic';

import './signup.scss';

const Signup = () => {
  const {
    control,
    register,
    handleSubmit,
    errors,
    getValues,
    getFieldState,
    setValue,
    onSubmit,
    selectedCheckbox,
    handleOnBack,
    handleOnCheckUncheckDeclaration,
  } = useLogic();

  return (
    <div className="full-height-wrapper">
      <div className="startingHeader">
        <div className="ps-4 d-flex align-items-center h-100">
          <a className="" href="/">
            <img
              src={signupJson?.logo?.image}
              alt="logoImage"
              width={signupJson?.logo?.width}
              height={signupJson?.logo?.height}
            />
          </a>
        </div>
      </div>
      <div className="main-content container-fluid w-100 h-100 customMainContainer">
        <div className="row loginContainer">
          <div className="col-12 col-lg-6 mt-1 d-flex justify-content-center align-item-center">
            <img
              src={signupJson?.leftImage?.image}
              alt="key-lock"
              className="imageResp"
              width={signupJson?.leftImage?.width}
              height={signupJson?.leftImage?.height}
            />
          </div>
          <div className="col-12 col-lg-6 allContainer d-flex justify-content-center align-items-center">
            <div className="loginInputsContainer p-5">
              <div className="loginHeading mb-3">
                {signupJson?.keyWordAndPhrases?.mainheading || ''}
              </div>
              <CustomForm errors={errors} onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  {(signupJson?.loginInputs || []).map(
                    (fieldDetails, index) => (
                      <div
                        className={
                          fieldDetails?.variableName === 'firstname'
                          || fieldDetails?.variableName === 'lastname'
                            ? 'col-12 col-lg-6 py-2'
                            : 'col-12 py-2'
                        }
                        key={fieldDetails?.id || index}
                      >
                        <FormReusableDynamicInputLists
                          control={control}
                          register={register}
                          errors={errors}
                          setValue={setValue}
                          getValues={getValues}
                          getFieldState={getFieldState}
                          variableName={fieldDetails?.variableName}
                          digitNumber={fieldDetails?.digitNumber}
                          containerClass="col-12"
                          selectedInputDetails={fieldDetails}
                          index={index}
                          validations={fieldDetails?.validations}
                        />
                      </div>
                    ),
                  )}
                  <div className="col-12">
                    <div className="termsAndConditionBox mt-2">
                      {(signupJson?.declarations || []).map(
                        (declarationDetails, index) => (
                          <div
                            key={declarationDetails?.id || index}
                            className=""
                          >
                            <CustomCheckBox
                              isChecked={selectedCheckbox.some(
                                (selectedItem) => selectedItem.id === declarationDetails.id,
                              )}
                              isRequiredFromJSON={
                                declarationDetails?.isRequired
                              }
                              label={declarationDetails?.body || ''}
                              onChange={() => handleOnCheckUncheckDeclaration(
                                declarationDetails,
                              )}
                            />
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                  <div className="mt-5 col-12 d-flex w-100 align-items-center justify-content-center">
                    <div className="col-6 pe-3">
                      <CustomButton
                        isSubmit
                        isFilled
                        isDisabled={selectedCheckbox?.length !== 2}
                        title={signupJson?.keyWordAndPhrases?.signup || ''}
                        buttonStyle={{ width: '100%' }}
                      />
                    </div>
                    <div className="col-6">
                      <CustomButton
                        title={signupJson?.keyWordAndPhrases?.backToLogin || ''}
                        buttonStyle={{ width: '100%' }}
                        onClick={handleOnBack}
                      />
                    </div>
                  </div>
                </div>
              </CustomForm>
            </div>
          </div>
        </div>
      </div>
      <div className="pageFooter d-flex align-items-center justify-content-center">
        {signupJson?.keyWordAndPhrases?.copyright || ''}
      </div>
    </div>
  );
};

export default Signup;
