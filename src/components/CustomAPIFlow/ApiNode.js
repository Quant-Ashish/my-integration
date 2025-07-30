/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import PropTypes from 'prop-types';
import { Handle, Position } from 'reactflow';

const ApiNode = ({
  id,
  data: {
    label,
    method,
    url,
    onDelete,
    onMethodChange,
    onUrlChange,
    onAddValidator,
    onAddTransformer,
    onAddChildApi,
  },
}) => {
  const methodId = `method-${id}`;
  const urlId = `url-${id}`;

  return (
    <div className="api-node">
      <div className="node-header">
        <h4>{label}</h4>
        <button
          type="button"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${label}`}
        >
          −
        </button>
      </div>

      <div className="api-details">
        <div className="detail-row">
          <label htmlFor={methodId}>Method:</label>
          <select
            id={methodId}
            value={method}
            onChange={(e) => onMethodChange(id, e.target.value)}
            aria-labelledby={`${methodId}-label`}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>

        <div className="detail-row">
          <label htmlFor={urlId}>URL:</label>
          <input
            id={urlId}
            type="text"
            value={url}
            onChange={(e) => onUrlChange(id, e.target.value)}
            aria-labelledby={`${urlId}-label`}
          />
        </div>

        <div className="add-actions">
          <button
            type="button"
            onClick={() => onAddValidator(id)}
            aria-label="Add validator"
          >
            + Validator
          </button>
          <button
            type="button"
            onClick={() => onAddTransformer(id)}
            aria-label="Add transformer"
          >
            + Transformer
          </button>
          <button
            type="button"
            onClick={() => onAddChildApi(id)}
            aria-label="Add child API"
          >
            + API Call
          </button>
        </div>
      </div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

ApiNode.propTypes = {
  id: PropTypes.string.isRequired,
  data: PropTypes.shape({
    label: PropTypes.string,
    method: PropTypes.oneOf(['GET', 'POST', 'PUT', 'DELETE']),
    url: PropTypes.string,
    onDelete: PropTypes.func.isRequired,
    onMethodChange: PropTypes.func.isRequired,
    onUrlChange: PropTypes.func.isRequired,
    onAddValidator: PropTypes.func.isRequired,
    onAddTransformer: PropTypes.func.isRequired,
    onAddChildApi: PropTypes.func.isRequired,
  }).isRequired,
};

ApiNode.defaultProps = {
  //   data: {
  //     label: 'API Node',
  //     method: 'GET',
  //     url: '',
  //   },
};

export default ApiNode;
