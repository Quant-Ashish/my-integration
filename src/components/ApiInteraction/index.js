import React, { useState } from 'react';
import PropTypes from 'prop-types'; // Added PropTypes
import {
  Form, Button, Card, Row, Col, Alert, ListGroup, Modal, Badge,
} from 'react-bootstrap'; // Added Badge
import useApiInteractionLogic from './Logic';

const ApiInteraction = ({ // Destructure props at the top
  initialPath,
  initialMethod,
  initialRequestBody,
  // Props to disable certain fields if they are fixed per page
  disablePath = false,
  disableMethod = false,
}) => {
  const {
    path,
    setPath,
    method,
    setMethod,
    headers,
    handleHeaderChange,
    addHeaderRow,
    removeHeaderRow,
    queryParams,
    handleQueryParamChange,
    addQueryParamRow,
    removeQueryParamRow,
    requestBody,
    setRequestBody,
    response,
    error,
    executeApiCall,
    // History related
    requestHistory,
    loadRequestFromHistory,
    clearRequestHistory,
    // Response view type
    responseViewType,
    setResponseViewType,
    // Export function
    exportRequestConfig,
    // Import function
    importRequestConfig,
  } = useApiInteractionLogic({ initialPath, initialMethod, initialRequestBody });

  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [copied, setCopied] = useState(false); // For copy to clipboard feedback
  const httpMethods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

  const handleLoadFromHistory = (historyEntry) => {
    loadRequestFromHistory(historyEntry);
    setShowHistoryModal(false); // Close modal after loading
  };

  return (
    <>
      {' '}
      {/* Fragment to wrap multiple top-level elements */}
      <Card>
        <Card.Header as="h5" className="d-flex justify-content-between align-items-center">
          API Request Configuration
          <Button variant="outline-secondary" size="sm" onClick={() => setShowHistoryModal(true)}>
            Request History
          </Button>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={(e) => { e.preventDefault(); executeApiCall(); }}>
            {/* Path and Method */}
            <Row className="mb-3">
              <Col md={8}>
                <Form.Group controlId="apiPath">
                  <Form.Label>API Endpoint Path</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="/projects"
                    value={path}
                    onChange={(e) => setPath(e.target.value)}
                    disabled={disablePath}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="apiMethod">
                  <Form.Label>HTTP Method</Form.Label>
                  <Form.Select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    disabled={disableMethod}
                  >
                    {httpMethods.map((m) => <option key={m} value={m}>{m}</option>)}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            {/* Query Parameters */}
            <Card className="mb-3">
              <Card.Header>Query Parameters</Card.Header>
              <Card.Body>
                {queryParams.map((param, index) => (
                  <Row key={param.key} className="mb-2 align-items-center">
                    <Col md={5}>
                      <Form.Control
                        type="text"
                        placeholder="Key"
                        value={param.key}
                        onChange={(e) => handleQueryParamChange(index, 'key', e.target.value)}
                      />
                    </Col>
                    <Col md={5}>
                      <Form.Control
                        type="text"
                        placeholder="Value"
                        value={param.value}
                        onChange={(e) => handleQueryParamChange(index, 'value', e.target.value)}
                      />
                    </Col>
                    <Col md={2}>
                      <Button variant="danger" size="sm" onClick={() => removeQueryParamRow(index)} disabled={queryParams.length === 1 && !param.key && !param.value}>
                        Remove
                      </Button>
                    </Col>
                  </Row>
                ))}
                <Button variant="secondary" size="sm" onClick={addQueryParamRow}>Add Query Parameter</Button>
              </Card.Body>
            </Card>

            {/* Headers */}
            <Card className="mb-3">
              <Card.Header>Headers</Card.Header>
              <Card.Body>
                {headers.map((header, index) => (
                  <Row key={index} className="mb-2 align-items-center">
                    <Col md={5}>
                      <Form.Control
                        type="text"
                        placeholder="Key (e.g., Content-Type)"
                        value={header.key}
                        onChange={(e) => handleHeaderChange(index, 'key', e.target.value)}
                      />
                    </Col>
                    <Col md={5}>
                      <Form.Control
                        type="text"
                        placeholder="Value (e.g., application/json)"
                        value={header.value}
                        onChange={(e) => handleHeaderChange(index, 'value', e.target.value)}
                      />
                    </Col>
                    <Col md={2}>
                      <Button variant="danger" size="sm" onClick={() => removeHeaderRow(index)} disabled={headers.length === 1 && !header.key && !header.value}>
                        Remove
                      </Button>
                    </Col>
                  </Row>
                ))}
                <Button variant="secondary" size="sm" onClick={addHeaderRow}>Add Header</Button>
              </Card.Body>
            </Card>

            {/* Request Body (for POST, PUT, PATCH) */}
            {['POST', 'PUT', 'PATCH'].includes(method.toUpperCase()) && (
            <Form.Group className="mb-3" controlId="apiRequestBody">
              <Form.Label>Request Body (JSON)</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                placeholder='{ "key": "value" }'
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
              />
            </Form.Group>
            )}

            <div className="d-flex gap-2">
              {' '}
              {/* Wrapper for buttons */}
              <Button variant="primary" type="submit">
                Send Request
              </Button>
              <Button variant="outline-info" onClick={exportRequestConfig} className="me-2">
                Export Request
              </Button>
              <Form.Group controlId="importFile" className="d-inline-block">
                {' '}
                {/* Using Form.Group to style button as label */}
                <Form.Label className="btn btn-outline-success">Import Request</Form.Label>
                <Form.Control
                  type="file"
                  accept=".json"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      importRequestConfig(e.target.files[0]);
                    }
                    e.target.value = null; // Reset file input
                  }}
                />
              </Form.Group>
            </div>
          </Form>

          {/* Response Display */}
          {error && (
          <Alert variant="danger" className="mt-3">
            <Alert.Heading>Error</Alert.Heading>
            <pre>{typeof error === 'string' ? error : JSON.stringify(error, null, 2)}</pre>
          </Alert>
          )}
          {response && (
          <Card className="mt-3">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <span>Response</span>
              <div>
                <Button
                  variant={responseViewType === 'pretty' ? 'primary' : 'outline-primary'}
                  size="sm"
                  className="me-2"
                  onClick={() => setResponseViewType('pretty')}
                >
                  Pretty
                </Button>
                <Button
                  variant={responseViewType === 'raw' ? 'primary' : 'outline-primary'}
                  size="sm"
                  className="me-2"
                  onClick={() => setResponseViewType('raw')}
                >
                  Raw
                </Button>
                {Array.isArray(response) && response.length > 0 && typeof response[0] === 'object' && (
                  <Button
                    variant={responseViewType === 'table' ? 'primary' : 'outline-primary'}
                    size="sm"
                    className="me-2"
                    onClick={() => setResponseViewType('table')}
                  >
                    Table
                  </Button>
                )}
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(response, null, 2));
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                >
                  {copied ? 'Copied!' : 'Copy JSON'}
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              {responseViewType === 'raw' && (
                <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                  {JSON.stringify(response)}
                </pre>
              )}
              {responseViewType === 'pretty' && (
                <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                  {JSON.stringify(response, null, 2)}
                </pre>
              )}
              {responseViewType === 'table' && Array.isArray(response) && response.length > 0 && typeof response[0] === 'object' && (
                <Table striped bordered hover responsive="sm" size="sm">
                  <thead>
                    <tr>
                      {Object.keys(response[0]).map((key) => <th key={key}>{key}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {response.map((item, index) => (
                      <tr key={index}>
                        {Object.values(item).map((val, i) => (
                          <td key={i}>{typeof val === 'object' ? JSON.stringify(val) : String(val)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
              {responseViewType === 'table' && (!Array.isArray(response) || response.length === 0 || typeof response[0] !== 'object') && (
                <Alert variant="info">Table view is only available for responses that are arrays of objects.</Alert>
              )}
            </Card.Body>
          </Card>
          )}
        </Card.Body>
      </Card>

      {/* Request History Modal */}
      <Modal show={showHistoryModal} onHide={() => setShowHistoryModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Request History</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {requestHistory.length === 0 ? (
            <p>No requests in history yet.</p>
          ) : (
            <ListGroup variant="flush">
              {requestHistory.map((entry) => (
                <ListGroup.Item key={entry.id} action onClick={() => handleLoadFromHistory(entry)} style={{ cursor: 'pointer' }}>
                  <div className="d-flex w-100 justify-content-between">
                    <h6 className="mb-1">
                      <Badge bg={entry.method === 'GET' ? 'info' : entry.method === 'POST' ? 'success' : entry.method === 'PUT' ? 'warning' : entry.method === 'DELETE' ? 'danger' : 'secondary'} className="me-2">
                      {entry.method}
                    </Badge>
                      {entry.url}
                    </h6>
                    <small>{new Date(entry.timestamp).toLocaleString()}</small>
                  </div>
                  {/* Optionally show params or snippet of body */}
                  {entry.params && Object.keys(entry.params).length > 0 && (
                  <small className="text-muted d-block">
                    Params:
                  {JSON.stringify(entry.params)}
                  </small>
                  )}
                  {entry.data && (
                  <small className="text-muted d-block">
                    Body:
                  {JSON.stringify(entry.data).substring(0, 50)}
                    ...
                </small>
                  )}
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-danger" onClick={() => { clearRequestHistory(); setShowHistoryModal(false); }} disabled={requestHistory.length === 0}>
            Clear History
          </Button>
          <Button variant="secondary" onClick={() => setShowHistoryModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

ApiInteraction.propTypes = {
  initialPath: PropTypes.string,
  initialMethod: PropTypes.string,
  initialRequestBody: PropTypes.string,
  disablePath: PropTypes.bool,
  disableMethod: PropTypes.bool,
};

ApiInteraction.defaultProps = {
  initialPath: '',
  initialMethod: 'GET',
  initialRequestBody: '',
  disablePath: false,
  disableMethod: false,
};

export default ApiInteraction;
