import { useNavigate } from 'react-router-dom';

import CustomButton from '../../../../components/CustomButton';
import CustomEditor from '../../../../components/CustomEditor';
import CustomForm from '../../../../components/CustomForm';
import FormReusableDynamicInputLists from '../../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';
import useLogic from './Logic';

import './css.scss';
import { ROUTES } from '../../../../routes/routes';

const AddEditTransformer = () => {
  const navigate = useNavigate();
  const {
    control,
    register,
    handleSubmit,
    errors,
    getValues,
    getFieldState,
    setValue,
    onSubmit,
    pageJson,
    inputData,
    setInputData,
    transformer,
    setTransformer,
    result,
    setResult,
  } = useLogic();

  return (
    <div className="px-4">
      <CustomForm errors={errors} onSubmit={handleSubmit(onSubmit)}>
        <div className="py-3 col-12 d-flex align-items-center justify-content-between">
          <div className="titleTextTwo col-3">Create</div>
          <div className="d-flex justify-content-end col-md-10 col-lg-8 col-12 gap-2">
            <CustomButton
              isSubmit
              isFilled
              title="Save"
            />
            <CustomButton
              title="Validate"
            />
            <CustomButton
              title="Validate By Tag"
            />
            <CustomButton
              title="Rego Debug"
            />
            <CustomButton
              isFilled
              title="Cancel"
              onClick={() => navigate(ROUTES?.qConsole?.transformer)}
            />
          </div>
        </div>
        <div className="row">
          {(pageJson?.inputList || [])?.map((field) => (
            <div
              key={field?.id}
              className={
                field?.type === 'multiTextField'
                  ? 'col-12 py-2'
                  : 'col-12 col-md-6 col-lg-4 py-2'
              }
            >
              <FormReusableDynamicInputLists
                // key={index}
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
                getValues={getValues}
                getFieldState={getFieldState}
                selectedInputDetails={field}
                variableName={field.variableName}
                validations={field.validations}
                containerClass="col-12"
                isMulti={field?.isMulti}
              />
            </div>
          ))}
        </div>
        <div className="py-2 pt-5">
          <div className="pane top-pane">
            <CustomEditor
              // language="javascript"
              language="application/json"
              displayName="Input Data"
              value={inputData}
              onChange={setInputData}
            />
            <CustomEditor
              language="go"
              displayName="Transformer"
              value={transformer}
              onChange={setTransformer}
            />
            <CustomEditor
              isReadOnly
              language="application/json"
              displayName="Result"
              value={result}
              onChange={setResult}
            />
          </div>
        </div>
      </CustomForm>
    </div>
  );
};

export default AddEditTransformer;
