/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import styled, { keyframes } from 'styled-components';
import theme from '../../constants/theme';

// Animations
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

const ripple = keyframes`
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(4); opacity: 0; }
`;

// Styled Components
const ButtonContainer = styled.button`
  position: relative;
  border: none;
  border-radius: 16px;
  padding: 20px 24px;
  font-size: var(--s18);
  line-height: var(--s24);
  font-family: ${() => theme?.tfb || 'inherit'};
  cursor: pointer;
  transition: all 0.3s ease;
  // overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #ffffff, #f8f9fa);
  color: ${({ $textColor }) => $textColor || theme?.pc};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  text-align: left;
  padding: 20px;
  // min-width: 200px;
  // min-height: 100px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
    animation: ${pulse} 1.5s infinite;
  }

  &:active {
    transform: translateY(1px);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  /* Filled Button Style */
  &.customButtonFilled,
  &.customButtonFilledV2 {
    background: linear-gradient(
      145deg,
      ${({ $backgroundColor }) => $backgroundColor || theme?.pc},
      color-mix(
        in srgb,
        ${({ $backgroundColor }) => $backgroundColor || theme?.pc} 80%,
        #000
      )
    );
    color: ${({ $textColor }) => $textColor || theme?.wc};
    box-shadow: 0 4px 20px color-mix(
      in srgb,
      ${({ $backgroundColor }) => $backgroundColor || theme?.pc} 20%,
      rgba(0, 0, 0, 0.1)
    );

    &:hover {
      background: linear-gradient(
        145deg,
        color-mix(
          in srgb,
          ${({ $backgroundColor }) => $backgroundColor || theme?.pc} 90%,
          #fff
        ),
        ${({ $backgroundColor }) => $backgroundColor || theme?.pc}
      );
    }
  }

  /* Outline Button Style */
  &.customButton {
    background: linear-gradient(145deg, #ffffff, #f8f9fa);
    color: ${({ $textColor }) => $textColor || theme?.pc};
    border: 1px solid ${({ $borderColor }) => $borderColor || '#e0e0e0'};
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);

    &:hover {
      border-color: ${({ $borderColor }) => $borderColor || theme?.pc};
    }
  }

  /* Disabled State */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
    animation: none !important;
  }

  /* Ripple effect */
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 5px;
    height: 5px;
    background: rgba(255, 255, 255, 0.5);
    opacity: 0;
    border-radius: 100%;
    transform: scale(1, 1) translate(-50%);
    transform-origin: 50% 50%;
  }

  &:focus:not(:active)::after {
    animation: ${ripple} 0.6s ease-out;
  }
`;

const ButtonText = styled.span`
  display: flex;
  align-items: center;
  font-size: var(--s18);
  line-height: var(--s24);
  font-family: var(--tf);
  color: ${({ $isFilled, $textColor }) => ($isFilled ? $textColor || 'var(--wc)' : $textColor || 'var(--pc)')};
  // margin-bottom: 8px;
  z-index: 2;
`;

const ButtonDescription = styled.span`
  font-size: var(--s14);
  line-height: var(--s20);
  color: ${({ $isFilled }) => ($isFilled ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.6)')};
  z-index: 2;
`;

const ButtonIcon = styled.img`
  margin-right: ${({ $hasTitle }) => ($hasTitle ? '8px' : '0')};
  height: 20px;
  width: auto;
  z-index: 2;
`;

const StatusIconContainer = styled.div`
  position: absolute;
  bottom: -10px;
  right: -10px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ $isFilled }) => ($isFilled ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.96)')};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 2;

  ${ButtonContainer}:hover & {
    transform: scale(1.1);
    animation: ${bounce} 0.8s infinite;
    background: ${({ $isFilled }) => ($isFilled ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.8)')};
  }
`;

const StatusIcon = styled.img`
  width: 16px;
  height: 16px;
  filter: ${({ $isFilled }) => ($isFilled ? 'brightness(0) invert(1)' : 'none')};
`;

const CustomButtonV2 = ({
  key = '',
  isV2 = false,
  isSubmit = false,
  title = 'Button Name',
  description = '',
  isFilled = false,
  isDisabled = false,
  icon = '',
  statusIcon = '',
  isColor = false,
  filledButtonClass = '',
  normalButtonClass = 'customButton',
  downloadFillButtonClass = 'downloadIcon justify-content-start pe-2',
  normalIconClass = 'icon normalIconColor justify-content-start pe-2',
  buttonStyle = {},
  iconColor = theme?.pc,
  backgroundColor = theme?.pc,
  textColor = '',
  borderColor = theme?.pc,
  onClick = () => {},
}) => {
  const getButtonClass = () => {
    if (isFilled) {
      return (
        filledButtonClass
        || (isV2 ? 'customButtonFilledV2' : 'customButtonFilled')
      );
    }
    return normalButtonClass;
  };

  return (
    <ButtonContainer
      key={key}
      type={isSubmit ? 'submit' : 'button'}
      className={getButtonClass()}
      style={buttonStyle}
      disabled={isDisabled}
      onClick={onClick}
      $backgroundColor={backgroundColor}
      $textColor={textColor}
      $borderColor={borderColor}
    >
      {icon && typeof icon === 'string' && (
        <ButtonIcon
          src={icon}
          alt="button icon"
          $hasTitle={!!title}
          className={isColor ? downloadFillButtonClass : normalIconClass}
          style={{
            filter: iconColor
              ? 'drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))'
              : 'none',
          }}
        />
      )}
      <ButtonText $isFilled={isFilled} $textColor={textColor}>
        {icon && typeof icon !== 'string' && (
          <span style={{ marginRight: title ? '8px' : '0' }}>{icon}</span>
        )}
        {title || ''}
      </ButtonText>
      {description && (
        <ButtonDescription $isFilled={isFilled}>
          {description}
        </ButtonDescription>
      )}
      {statusIcon && (
        <StatusIconContainer $isFilled={isFilled}>
          <StatusIcon
            src={statusIcon}
            alt="status icon"
            $isFilled={isFilled}
          />
        </StatusIconContainer>
      )}
    </ButtonContainer>
  );
};

CustomButtonV2.propTypes = {
  key: PropTypes.string,
  isV2: PropTypes.bool,
  isSubmit: PropTypes.bool,
  title: PropTypes.string,
  description: PropTypes.string,
  isFilled: PropTypes.bool,
  isDisabled: PropTypes.bool,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  statusIcon: PropTypes.string,
  isColor: PropTypes.bool,
  filledButtonClass: PropTypes.string,
  normalButtonClass: PropTypes.string,
  downloadFillButtonClass: PropTypes.string,
  normalIconClass: PropTypes.string,
  buttonStyle: PropTypes.object,
  iconColor: PropTypes.string,
  backgroundColor: PropTypes.string,
  textColor: PropTypes.string,
  borderColor: PropTypes.string,
  onClick: PropTypes.func,
};

CustomButtonV2.defaultProps = {
  key: '',
  isV2: false,
  isSubmit: false,
  title: 'Button Name',
  description: '',
  isFilled: false,
  isDisabled: false,
  icon: '',
  statusIcon: '',
  isColor: false,
  filledButtonClass: '',
  normalButtonClass: 'customButton',
  downloadFillButtonClass: 'downloadIcon justify-content-start pe-2',
  normalIconClass: 'icon normalIconColor justify-content-start pe-2',
  buttonStyle: {},
  iconColor: theme?.sc,
  backgroundColor: theme?.sc,
  textColor: '',
  borderColor: theme?.sc,
  onClick: () => {},
};

export default CustomButtonV2;
