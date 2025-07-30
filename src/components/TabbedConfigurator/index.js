import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Modal, Tabs, Tab, Form, Button,
} from 'react-bootstrap';

const TabbedConfigurator = ({
  show,
  onHide,
  title,
  config,
  onSave,
  onChange,
  nodeOptions,
}) => {
  const [activeKey, setActiveKey] = useState('api');

  const handleChange = (field) => (e) => {
    onChange(field, e.target.value);
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          Configure:
          {title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Tabs
          activeKey={activeKey}
          onSelect={(k) => setActiveKey(k)}
          className="mb-3"
        >
          <Tab eventKey="api" title="API Details">
            <Form.Group controlId="formMethod">
              <Form.Label>Target API Method</Form.Label>
              <Form.Control
                as="select"
                value={config.method}
                onChange={handleChange('method')}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </Form.Control>
            </Form.Group>
            <Form.Group controlId="formHost">
              <Form.Label>Target API Host</Form.Label>
              <Form.Control
                type="text"
                value={config.host}
                onChange={handleChange('host')}
              />
            </Form.Group>
            <Form.Group controlId="formUrl">
              <Form.Label>Target API URL</Form.Label>
              <Form.Control
                type="text"
                value={config.url}
                onChange={handleChange('url')}
              />
            </Form.Group>
            <Form.Group controlId="formEncoding">
              <Form.Label>Encoding</Form.Label>
              <Form.Control
                as="select"
                value={config.encoding}
                onChange={handleChange('encoding')}
              >
                <option value="json">JSON</option>
                <option value="xml">XML</option>
                <option value="form-data">Form Data</option>
              </Form.Control>
            </Form.Group>
            <Form.Group controlId="formOrderAfter">
              <Form.Label>Execute After (for sequential flow)</Form.Label>
              <Form.Control
                as="select"
                value={config.orderAfter || ''}
                onChange={handleChange('orderAfter')}
              >
                <option value="">None</option>
                {nodeOptions.map((node) => (
                  <option key={node.value} value={node.value}>
                    {node.label}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>
          </Tab>

          <Tab eventKey="validator" title="Validator">
            <Form.Group controlId="formValidator">
              <Form.Label>Validator Logic</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                value={config.validator}
                onChange={handleChange('validator')}
                placeholder="Enter request/response validation logic"
              />
            </Form.Group>
          </Tab>

          <Tab eventKey="transformer" title="Transformer">
            <Form.Group controlId="formTransformer">
              <Form.Label>Transformer Logic</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                value={config.transformer}
                onChange={handleChange('transformer')}
                placeholder="Enter request/response transformation logic"
              />
            </Form.Group>
          </Tab>
        </Tabs>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onSave}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

TabbedConfigurator.propTypes = {
  show: PropTypes.bool.isRequired,
  onHide: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  config: PropTypes.shape({
    method: PropTypes.string,
    host: PropTypes.string,
    url: PropTypes.string,
    encoding: PropTypes.string,
    validator: PropTypes.string,
    transformer: PropTypes.string,
    orderAfter: PropTypes.string,
  }).isRequired,
  onSave: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
  nodeOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default TabbedConfigurator;
