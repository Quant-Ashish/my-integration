// import DataTable from "../../../components/DataTable";
import { dataTable, addtable } from '../../../json/QTables/dataTable';
import DataTable from '../../../components/DataTable';
import FormReusableDynamicInputLists from '../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';
import CustomButton from '../../../components/CustomButton';
import CustomForm from '../../../components/CustomForm';
import CustomModal from '../../../components/CustomModal';
import useLogic from './useLogic';

const DataTablePage = () => {
  const {
    control,
    register,
    handleSubmit,
    errors,
    getValues,
    getFieldState,
    setValue,
    onSubmit,
    columns,
    submitedData,
    addData,
    isOpen,
    setIsOpen,
    // setColumns,
  } = useLogic();

  return (
    <div className="w-100 px-3">
      <CustomForm errors={errors} onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          {(dataTable?.inputFeilds || []).map((fieldDetails, index) => (
            <div
              className="col-xl-3 col-lg-4 col-sm-6 col-12 py-3"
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
          <div className="mt-5 col-12 d-flex w-100 align-items-center justify-content-center flex-wrap">
            {(dataTable?.searchButtonCode || []).map((fieldDetails) => (
              <div className="col-xl-2 col-lg-3 col-sm-4 col-12 pe-3 mt-2">
                <CustomButton
                  isSubmit
                  isFilled
                  title={fieldDetails?.title}
                  buttonStyle={{ width: '100%' }}
                />
              </div>
            ))}
          </div>
        </div>
      </CustomForm>

      <div className="mt-5 col-12 d-flex w-100 align-items-center justify-content-end flex-wrap">
        {/* {(dataTable?.qButtonCode || []).map((fieldDetails) => ( */}
        <div className="pe-3 mt-2">
          <CustomButton
            isFilled
            title="Add"
            onClick={addData}
          />
        </div>
        {/* ))} */}
      </div>

      <div>
        <DataTable
        // isCustomButton
        // columnVisibility
        // searchable
        // selectable
        // exportable
        // draggableRows
          draggableColumns
          resizableColumns
          columns={columns}
          data={submitedData}
        // actions={actions}
          pageSize={10}
        />
      </div>
      <div>
        <CustomModal
          isOpen={!isOpen}
          onClose={() => { setIsOpen(true); }}
          style={{ top: '50% ', maxWidth: '80%', transform: 'translateY(-50%)' }}
        >
          <CustomForm errors={errors} onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
              {(addtable?.inputFeilds || []).map((fieldDetails, index) => (
                <div
                  className="col-xl-6 col-lg-6 col-sm-6 col-12 py-3"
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
              <div className="mt-5 col-12 d-flex w-100 align-items-center justify-content-center flex-wrap">
                {(addtable?.searchButtonCode || []).map((fieldDetails) => (
                  <div className="col-xl-2 col-lg-3 col-sm-4 col-12 pe-3 mt-2">
                    <CustomButton
                      isSubmit
                      isFilled
                      title={fieldDetails?.title}
                      buttonStyle={{ width: '100%' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </CustomForm>
        </CustomModal>
      </div>
    </div>
  );
};

export default DataTablePage;
