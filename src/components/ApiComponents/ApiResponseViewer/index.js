/* eslint-disable react/prop-types */
import React from 'react';
import JSONPretty from 'react-json-pretty';
import 'react-json-pretty/themes/monikai.css';

const ApiResponseViewer = ({ response }) => {
  if (!response) return null;

  return (
    <div className="api-response-viewer">
      <h3>Response</h3>
      <div className="status">
        Status:
        {' '}
        {response.status}
        {' '}
        {response.statusText}
      </div>
      <JSONPretty id="json-pretty" data={response.data} />
    </div>
  );
};

export default ApiResponseViewer;
