import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import styled, { keyframes } from 'styled-components';

/**
 * A beautiful 3D slide-in modal with title support
 *
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether modal is open (required)
 * @param {function} props.onClose - Close handler (required)
 * @param {ReactNode} props.children - Modal content (required)
 * @param {string} [props.title] - Modal title (optional)
 * @param {number} [props.width=35] - Modal width percentage (desktop)
 * @param {boolean} [props.closeOnBackdropClick=false] - Close when clicking backdrop
 * @param {boolean} [props.closeOnEscape=true] - Close when pressing Escape
 * @param {number} [props.animationDuration=0.5] - Animation duration in seconds
 * @param {string} [props.backgroundColor='#ffffff'] - Modal background color
 * @param {string} [props.backdropBlur='12px'] - Backdrop blur intensity
 * @param {string} [props.backdropColor='rgba(0, 0, 0, 0.7)'] - Backdrop color
 * @param {string} [props.closeButtonColor='#6c757d'] - Close button color
 * @param {string} [props.closeButtonHoverColor='#495057'] - Close button hover color
 * @param {string} [props.titleColor='#343a40'] - Title text color
 * @param {number} [props.perspective=1500] - 3D perspective value
 * @param {number} [props.rotateY=10] - Initial 3D rotation angle
 */
const SlideInModal = ({
  isOpen,
  onClose,
  children,
  title,
  width = 60,
  closeOnBackdropClick = false,
  closeOnEscape = true,
  animationDuration = 0.5,
  backgroundColor = '#ffffff',
  backdropBlur = '12px',
  backdropColor = 'rgba(0, 0, 0, 0.7)',
  closeButtonColor = '#6c757d',
  closeButtonHoverColor = '#495057',
  titleColor = '#343a40',
  perspective = 1500,
  rotateY = 10,
  modalZIndex = 1001,
  backDropZIndex = 1000,
}) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && closeOnEscape) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, closeOnEscape]);

  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div>
      {isOpen && (
        <>
          <Backdrop
            onClick={handleBackdropClick}
            role="presentation"
            aria-hidden="true"
            $blur={backdropBlur}
            $color={backdropColor}
            $animationDuration={animationDuration}
            $isOpen={isOpen}
            $zIndex={backDropZIndex}
          />
          <ModalContainer
            role="dialog"
            aria-modal="true"
            $width={width}
            $animationDuration={animationDuration}
            $backgroundColor={backgroundColor}
            $perspective={perspective}
            $rotateY={rotateY}
            $isOpen={isOpen}
            $zIndex={modalZIndex}
          >
            <Header>
              <CloseButton
                onClick={onClose}
                aria-label="Close modal"
                $color={closeButtonColor}
                $hoverColor={closeButtonHoverColor}
              >
                <CloseIcon viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </CloseIcon>
              </CloseButton>
              {title && <Title $color={titleColor}>{title}</Title>}
            </Header>
            <Content>{children}</Content>
          </ModalContainer>
        </>
      )}
    </div>
  );
};

SlideInModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  width: PropTypes.number,
  closeOnBackdropClick: PropTypes.bool,
  closeOnEscape: PropTypes.bool,
  animationDuration: PropTypes.number,
  backgroundColor: PropTypes.string,
  backdropBlur: PropTypes.string,
  backdropColor: PropTypes.string,
  closeButtonColor: PropTypes.string,
  closeButtonHoverColor: PropTypes.string,
  titleColor: PropTypes.string,
  perspective: PropTypes.number,
  rotateY: PropTypes.number,
  modalZIndex: PropTypes.number,
  backDropZIndex: PropTypes.number,
};

SlideInModal.defaultProps = {
  title: undefined,
  width: 60,
  closeOnBackdropClick: false,
  closeOnEscape: true,
  animationDuration: 0.5,
  backgroundColor: '#ffffff',
  backdropBlur: '12px',
  backdropColor: 'rgba(0, 0, 0, 0.7)',
  closeButtonColor: '#6c757d',
  closeButtonHoverColor: '#495057',
  titleColor: '#343a40',
  perspective: 1500,
  rotateY: 10,
  modalZIndex: 1001,
  backDropZIndex: 1000,
};

// Animations
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

const slideIn = keyframes`
  from { 
    transform: translateX(100%) rotateY(-${(props) => props.$rotateY}deg);
    opacity: 0;
  }
  to { 
    transform: translateX(0) rotateY(0);
    opacity: 1;
  }
`;

const slideOut = keyframes`
  from { 
    transform: translateX(0) rotateY(0);
    opacity: 1;
  }
  to { 
    transform: translateX(100%) rotateY(-${(props) => props.$rotateY}deg);
    opacity: 0;
  }
`;

// Styled components
const Backdrop = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: ${({ $color }) => $color};
  backdrop-filter: blur(${({ $blur }) => $blur});
  z-index: ${({ $zIndex }) => $zIndex};
  animation: ${({ $isOpen }) => ($isOpen ? fadeIn : fadeOut)}
    ${({ $animationDuration }) => $animationDuration}s ease forwards;
`;

const ModalContainer = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: ${({ $width }) => $width}%;
  background-color: ${({ $backgroundColor }) => $backgroundColor};
  z-index: ${({ $zIndex }) => $zIndex};
  perspective: ${({ $perspective }) => $perspective}px;
  transform-origin: right center;
  box-shadow: -5px 0 25px rgba(0, 0, 0, 0.2);
  animation: ${({ $isOpen }) => ($isOpen ? slideIn : slideOut)}
    ${({ $animationDuration }) => $animationDuration}s ease forwards;
  overflow-y: auto;

  @media (max-width: 768px) {
    width: 65%;
  }

  @media (max-width: 480px) {
    width: 85%;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.05) 0%, transparent 5%);
    pointer-events: none;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  position: relative;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ $color }) => $color};
  z-index: 1002;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  margin-right: 16px;

  &:hover {
    color: ${({ $hoverColor }) => $hoverColor};
    transform: rotate(90deg);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
  }
`;

const CloseIcon = styled.svg`
  width: 24px;
  height: 24px;
  fill: currentColor;
`;

const Title = styled.h2`
  color: ${({ $color }) => $color};
  margin: 0;
  font-size: 1.5rem;
  font-family: var(--tfb);
`;

const Content = styled.div`
  padding: 30px;
  height: calc(100% - 85px);
  transform-style: preserve-3d;
  overflow-y: auto;
`;

export default SlideInModal;
