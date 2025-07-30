/* eslint-disable react/prop-types */
import React, { useState } from 'react';

const ApiRequestForm = ({ endpoint, method, onSendRequest }) => {
  const [params, setParams] = useState({});
  const [headers, setHeaders] = useState({});
  const [body, setBody] = useState('');

  const handleParamChange = (key, value) => {
    setParams({ ...params, [key]: value });
  };

  const handleHeaderChange = (key, value) => {
    setHeaders({ ...headers, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendRequest({
      params,
      headers,
      body: body ? JSON.parse(body) : undefined,
    });
  };

  return (
    <div className="api-request-form">
      <h3>
        {method}
        {' '}
        {endpoint}
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h4>Query Parameters</h4>
          {/* Add dynamic parameter inputs based on the API */}
          <div className="param-input">
            <input
              type="text"
              placeholder="Parameter name"
              onChange={(e) => handleParamChange(e.target.value, e.target.value)}
            />
            <input
              type="text"
              placeholder="Parameter value"
              onChange={(e) => handleParamChange(e.target.value, e.target.value)}
            />
          </div>
        </div>

        <div className="form-section">
          <h4>Headers</h4>
          <div className="header-input">
            <input
              type="text"
              placeholder="Header name"
              onChange={(e) => handleHeaderChange(e.target.value, e.target.value)}
            />
            <input
              type="text"
              placeholder="Header value"
              onChange={(e) => handleHeaderChange(e.target.value, e.target.value)}
            />
          </div>
        </div>

        {method === 'POST' || method === 'PUT' ? (
          <div className="form-section">
            <h4>Request Body</h4>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Enter JSON body"
            />
          </div>
        ) : null}

        <button type="submit">Send Request</button>
      </form>
    </div>
  );
};

export default ApiRequestForm;
