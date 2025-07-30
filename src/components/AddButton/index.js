import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const AddButton = ({ onClick = () => {}, title = 'data' }) => (
  <EmbeddedBoxContainer onClick={onClick}>
    <PlusSign>+</PlusSign>
    <ButtonText>{`Click to Add ${title}`}</ButtonText>
  </EmbeddedBoxContainer>
);

AddButton.propTypes = {
  title: PropTypes.string,
  onClick: PropTypes.func,
};

AddButton.defaultProps = {
  title: 'data',
  onClick: () => {},
};

const EmbeddedBoxContainer = styled.div`
  position: relative;
  width: 100%;
  height: 150px;
  border: 2px dashed #7e7e7e;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #f8f9fa;
  box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.1),
    inset -2px -2px 5px rgba(255, 255, 255, 0.8), 0 4px 6px rgba(0, 0, 0, 0.05);

  &:hover {
    border-color: #4a90e2;
    background-color: #f0f5ff;
    transform: translateY(-2px);
    box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.1),
      inset -2px -2px 5px rgba(255, 255, 255, 0.8),
      0 6px 10px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
    box-shadow: inset 3px 3px 6px rgba(0, 0, 0, 0.2),
      inset -3px -3px 6px rgba(255, 255, 255, 0.7);
  }
`;

const PlusSign = styled.span`
  font-size: 48px;
  color: #7e7e7e;
  margin-bottom: 8px;
  transition: all 0.3s ease;

  ${EmbeddedBoxContainer}:hover & {
    color: #4a90e2;
    transform: scale(1.1);
  }
`;

const ButtonText = styled.span`
  font-size: 14px;
  color: #7e7e7e;
  font-weight: 500;
  transition: all 0.3s ease;

  ${EmbeddedBoxContainer}:hover & {
    color: #4a90e2;
  }
`;

export default AddButton;
