import React from 'react';
// import PropTypes from 'prop-types'; // Added PropTypes
import { Card, Row, Col } from 'react-bootstrap';
import CustomForm from '../CustomForm';
import FormReusableDynamicInputLists from '../CustomForm/FormComponents/FormReusableDynamicInputLists';
import CustomButton from '../CustomButton'; // Adjusted path
import useGitLabAuthLogic from './Logic'; // Adjusted path
import { gitlabAuthJson } from '../../json/gitlabAuthJson'; // Adjusted path

const GitLabAuth = () => {
  const {
    control,
    register,
    handleSubmit,
    errors,
    setValue, // Keep setValue for useEffect updates
    getValues,
    getFieldState, // Added based on typical use with FormReusableDynamicInputLists
    onSubmit,
    handleClearToken,
    currentTokenState,
  } = useGitLabAuthLogic();

  const isTokenSet = () => !!currentTokenState;

  return (
    <Card className="mb-3">
      <Card.Header as="h5">{gitlabAuthJson.formTitle}</Card.Header>
      <Card.Body>
        <CustomForm onSubmit={handleSubmit(onSubmit)}>
          <Row className="mb-3">
            {/* Assuming FormReusableDynamicInputLists handles label and input layout well enough.
                If specific sm={3} for label and sm={9} for input is needed like before,
                this might need adjustment or
                FormReusableDynamicInputLists might need a prop for it.
                For now, using its default layout within a Col. */}
            <Col>
              {(gitlabAuthJson.tokenInput || []).map((fieldDetails, index) => (
                <FormReusableDynamicInputLists
                  key={fieldDetails.id || index}
                  control={control}
                  register={register}
                  errors={errors}
                  setValue={setValue}
                  getValues={getValues}
                  getFieldState={getFieldState} // Pass it down
                  variableName={fieldDetails.variableName}
                  selectedInputDetails={fieldDetails}
                  // containerClass={fieldDetails.containerClass || "col-12"} // Use class from JSON
                  // No explicit label sm={3}
                  // and input sm={9} here, relies on FormReusableDynamicInputLists internal layout
                  // If FormReusableDynamicInputLists doesn't have
                  // label props for horizontal forms, this might look different.
                  // It seems FormTextField
                  // (used by FormReusableDynamicInputLists) has its own label handling.
                />
              ))}
            </Col>
          </Row>
          <Row>
            {/* Buttons will flow naturally; d-flex and gap-2 handle spacing. */}
            <Col className="d-flex gap-2 mt-3">
              <CustomButton
                isSubmit
                title={gitlabAuthJson.buttons.saveToken.title}
                isFilled={gitlabAuthJson.buttons.saveToken.isFilled}
                // Add other props from json if needed e.g. buttonStyle={{ width: 'auto' }}
              />
              <CustomButton
                onClick={handleClearToken}
                title={gitlabAuthJson.buttons.clearToken.title}
                isFilled={gitlabAuthJson.buttons.clearToken.isFilled}
                // Add other props from json if needed
              />
            </Col>
          </Row>
          {isTokenSet() && (
            <Row className="mt-2">
              <Col>
                {' '}
                {/* Full width for the message */}
                <small className="text-success">GitLab PAT is currently set in this session.</small>
              </Col>
            </Row>
          )}
        </CustomForm>
      </Card.Body>
    </Card>
  );
};

GitLabAuth.propTypes = {
  // This component currently takes no direct props.
  // Props are implicitly passed via the useGitLabAuthLogic hook and gitlabAuthJson import.
};

GitLabAuth.defaultProps = {
  // No default props needed as there are no direct props.
};

export default GitLabAuth;
