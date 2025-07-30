import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import theme from '../../constants/theme';

// Styled Components for the 3D effect
const ButtonContainer = styled.button`
  // position: relative;
  border: none;
  border-radius: 25px;
  padding: 12px 24px;
  font-size: var(--s18);
  line-height: var(--s24);
  font-family: ${() => theme?.tfb || 'inherit'};
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform-style: preserve-3d;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 12px rgba(0, 0, 0, 0.08);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.12);
  }

  &:active {
    transform: translateY(1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08);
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
    text-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2),
      0 4px 8px rgba(0, 0, 0, 0.2),
      0 6px 12px
        color-mix(
          in srgb,
          ${({ backgroundColor }) => backgroundColor || theme?.pc} 20%,
          rgba(0, 0, 0, 0.15)
        );

    &:hover {
      background: linear-gradient(
        145deg,
        color-mix(
          in srgb,
          ${({ backgroundColor }) => backgroundColor || theme?.pc} 90%,
          #fff
        ),
        ${({ backgroundColor }) => backgroundColor || theme?.pc}
      );
    }
  }

  /* Outline Button Style */
  &.customButton {
    background: linear-gradient(145deg, #ffffff, #f8f9fa);
    color: ${({ $textColor }) => $textColor || theme?.pc};
    border: 1px solid ${({ $borderColor }) => $borderColor || theme?.pc};
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.8),
      0 3px 6px rgba(0, 0, 0, 0.1);

    &:hover {
      background: linear-gradient(145deg, #f8f9fa, #ffffff);
    }
  }

  /* Disabled State */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }

  /* Glossy Top Effect */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 40%;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0.2) 0%,
      rgba(255, 255, 255, 0) 100%
    );
    border-radius: 25px 25px 0 0;
    pointer-events: none;
  }
`;

const ButtonText = styled.span`
  display: flex;
  align-items: center;
  font-size: var(--s18);
  line-height: var(--s24);
  font-family: var(--tf);
  color: ${({ $isFilled, textColor }) => ($isFilled ? textColor || 'var(--wc)' : textColor || 'var(--pc)')};
`;

const ButtonIcon = styled.img`
  margin-right: ${({ $hasTitle }) => ($hasTitle ? '8px' : '0')};
  height: 20px;
  width: auto;
`;

const CustomButton = ({
  key = '',
  isV2 = false,
  isSubmit = false,
  title = 'Button Name',
  isFilled = false,
  isDisabled = false,
  icon = '',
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
      <ButtonText $isFilled={isFilled} textColor={textColor}>
        {icon && typeof icon !== 'string' && (
          <span style={{ marginRight: title ? '8px' : '0' }}>{icon}</span>
        )}
        {title || ''}
      </ButtonText>
    </ButtonContainer>
  );
};

CustomButton.propTypes = {
  key: PropTypes.string,
  isV2: PropTypes.bool,
  isSubmit: PropTypes.bool,
  title: PropTypes.string,
  isFilled: PropTypes.bool,
  isDisabled: PropTypes.bool,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  isColor: PropTypes.bool,
  filledButtonClass: PropTypes.string,
  normalButtonClass: PropTypes.string,
  downloadFillButtonClass: PropTypes.string,
  normalIconClass: PropTypes.string,
  // eslint-disable-next-line react/forbid-prop-types
  buttonStyle: PropTypes.object,
  iconColor: PropTypes.string,
  backgroundColor: PropTypes.string,
  textColor: PropTypes.string,
  borderColor: PropTypes.string,
  onClick: PropTypes.func,
};

CustomButton.defaultProps = {
  key: '',
  isV2: false,
  isSubmit: false,
  title: 'Button Name',
  isFilled: false,
  isDisabled: false,
  icon: '',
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

export default CustomButton;
