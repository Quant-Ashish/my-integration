/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import { Handle, Position } from 'reactflow';

const ValidatorNode = ({
  id,
  data: {
    type, schema, onDelete, onTypeChange, onSchemaChange,
  },
}) => (
  <div className="validator-node">
    <div className="node-header">
      <h4>Validator</h4>
      <button type="button" onClick={() => onDelete(id)}>
        −
      </button>
    </div>

    <div className="validator-details">
      <div className="detail-row">
        <label htmlFor={`validator-type-${id}`}>Type:</label>
        <select
          id={`validator-type-${id}`}
          value={type}
          onChange={(e) => onTypeChange(id, e.target.value)}
        >
          <option value="request">Request</option>
          <option value="response">Response</option>
        </select>
      </div>

      <div className="detail-row">
        <label htmlFor={`validator-schema-${id}`}>Schema:</label>
        <textarea
          id={`validator-schema-${id}`}
          value={JSON.stringify(schema, null, 2)}
          onChange={(e) => {
            try {
              onSchemaChange(id, JSON.parse(e.target.value));
            } catch (err) {
              // Handle JSON parse error
            }
          }}
        />
      </div>
    </div>

    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </div>
);

ValidatorNode.propTypes = {
  id: PropTypes.string.isRequired,
  data: PropTypes.shape({
    type: PropTypes.oneOf(['request', 'response']),
    schema: PropTypes.object,
    onDelete: PropTypes.func.isRequired,
    onTypeChange: PropTypes.func.isRequired,
    onSchemaChange: PropTypes.func.isRequired,
  }).isRequired,
};

ValidatorNode.defaultProps = {
//   data: {
//     type: "request",
//     schema: {},
//   },
};

export default ValidatorNode;
