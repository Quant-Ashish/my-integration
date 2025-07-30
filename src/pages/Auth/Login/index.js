import React from 'react';

import { loginJson } from '../../../json/login';
import CustomButton from '../../../components/CustomButton';
import CustomForm from '../../../components/CustomForm';
import FormReusableDynamicInputLists from '../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';
import useLogic from './Logic';

import './login.scss';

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
    handleOnClickSignup,
  } = useLogic();

  return (
    <div className="full-height-wrapper">
      <div className="startingHeader">
        <div className="ps-4 d-flex align-items-center h-100">
          <a className="" href="/">
            <img
              src={loginJson?.logo?.image}
              alt="logoImage"
              width={loginJson?.logo?.width}
              height={loginJson?.logo?.height}
            />
          </a>
        </div>
      </div>
      <div className="main-content container-fluid w-100 h-100 customMainContainer">
        <div className="row loginContainer">
          <div className="col-12 col-lg-6 mt-1 d-flex justify-content-center align-item-center">
            <img
              src={loginJson?.leftImage?.image}
              alt="key-lock"
              className="imageResp"
              width={loginJson?.leftImage?.width}
              height={loginJson?.leftImage?.height}
            />
          </div>
          <div className="col-12 col-lg-6 allContainer d-flex justify-content-center align-items-center">
            <div className="loginInputsContainer p-5">
              <div className="loginHeading mb-3">
                {loginJson?.keyWordAndPhrases?.mainheading || ''}
              </div>
              <CustomForm errors={errors} onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  {(loginJson?.loginInputs || []).map((fieldDetails, index) => (
                    <div
                      className="col-12 py-2"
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
                  ))}
                  <div className="mt-5 col-12 d-flex w-100 align-items-center justify-content-center">
                    <div className="col-6 pe-3">
                      <CustomButton
                        isSubmit
                        isFilled
                        title={loginJson?.keyWordAndPhrases?.signin || ''}
                        buttonStyle={{ width: '100%' }}
                      />
                    </div>
                    <div className="col-6">
                      <CustomButton
                        title={loginJson?.keyWordAndPhrases?.signup || ''}
                        buttonStyle={{ width: '100%' }}
                        onClick={handleOnClickSignup}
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
        {loginJson?.keyWordAndPhrases?.copyright || ''}
      </div>
    </div>
  );
};

export default Signup;
