/* eslint-disable no-nested-ternary */
import DataTable from '../../../components/DataTable';
import SlideInModal from '../../../components/SlideInModal';
import useLogic from './Logic';

const Integration = () => {
  const {
    actions,
    modelTitleName,
    handleRefresh,
    handleColumnReorder,
    handleExport,
    handleRowReorder,
    renderCreateForm,
    isModalOpen,
    setIsModalOpen,
    loading,
    columns,
    cellData,
    currentStage,
    currentSecondModalStage,
    currentThirdModalStage,
  } = useLogic();
  console.log(
    currentThirdModalStage,
    isModalOpen,
  );

  return (
    <div style={{ padding: '20px', margin: '0 auto' }}>
      <h1>Integration List</h1>
      <DataTable
        isCustomButton
        columnVisibility
        searchable
        // selectable
        exportable
        // draggableRows
        draggableColumns
        resizableColumns
        columns={columns}
        data={cellData}
        actions={actions}
        pageSize={10}
        onExport={handleExport}
        onRefresh={handleRefresh}
        loading={loading}
        onRowReorder={handleRowReorder}
        onColumnReorder={handleColumnReorder}
        customButton={{ title: 'Create', onClick: () => setIsModalOpen((prev) => ({ ...prev, one: true })) }}
      />
      <SlideInModal
        isOpen={isModalOpen?.one}
        onClose={() => setIsModalOpen((prev) => ({ ...prev, one: false }))}
        title={modelTitleName('first')}
        titleColor="#4e44ce"
        width={currentStage?.stage === 'triggerpoint' ? 90 : 40}
        backgroundColor="#f8f9fa"
      >
        {renderCreateForm('first')}
      </SlideInModal>
      <SlideInModal
        modalZIndex={1004}
        backDropZIndex={1003}
        isOpen={isModalOpen?.two}
        onClose={() => setIsModalOpen((prev) => ({ ...prev, two: false }))}
        title={modelTitleName('second')}
        titleColor="#4e44ce"
        width={
          currentSecondModalStage?.stage === 'createTriggerTwo'
            ? 85
            : currentSecondModalStage?.stage === 'createTriggerOne'
              || currentSecondModalStage?.stage === 'addTargetApi'
              ? 75
              : 40
        }
        backgroundColor="#f8f9fa"
      >
        {renderCreateForm('second')}
      </SlideInModal>
      <SlideInModal
        modalZIndex={1006}
        backDropZIndex={1005}
        isOpen={isModalOpen?.three}
        onClose={() => setIsModalOpen((prev) => ({ ...prev, three: false }))}
        title={modelTitleName('third')}
        titleColor="#4e44ce"
        width={currentThirdModalStage?.stage === 'addTargetApi' ? 75 : 40}
        backgroundColor="#f8f9fa"
      >
        {renderCreateForm('third')}
      </SlideInModal>
    </div>
  );
};

export default Integration;
