import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const NodeContainer = styled.div`
  border: 2px solid;
  border-color: ${(props) => (props.type === 'parallel' ? '#0dcaf0' : '#0d6efd')};
  background-color: #fff;
  border-radius: 0.5rem;
  padding: 1rem;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);
  text-align: center;
  min-width: 200px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  }
`;

const BoxNode = ({ data }) => <NodeContainer type={data.type}>{data.label}</NodeContainer>;

BoxNode.propTypes = {
  data: PropTypes.shape({
    label: PropTypes.string.isRequired,
    type: PropTypes.string,
  }).isRequired,
};

export default BoxNode;
