/* eslint-disable react/no-array-index-key */
import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
// import { Button } from 'react-bootstrap';
import './ErrorPage.scss';
import CustomButton from '../CustomButton';

const ErrorPage = ({ error, onRetry }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Add browser support classes
    if (!CSS.supports('background-clip', 'text')) {
      document.documentElement.classList.add('no-cssgradients');
    }
    if (!CSS.supports('animation', 'gentleBounce 1s infinite')) {
      document.documentElement.classList.add('no-cssanimations');
    }
    // Add 3D tilt effect
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const {
        left, top, width, height,
      } = container.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      container.style.transform = `
      perspective(1000px)
      rotateX(${y * 10}deg)
      rotateY(${x * -10}deg)
      scale(1.03)
    `;
    };

    const handleMouseLeave = () => {
      container.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup function - no return statement needed
    const cleanup = () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };

    cleanup();
  }, []);

  return (
    <div className="error-page">
      {/* Animated background */}
      <div className="error-bg-animation">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="error-bg-circle" />
        ))}
      </div>

      {/* Main content with 3D effect */}
      <div ref={containerRef} className="error-content-container">
        <div className="error-content">
          {/* Animated error icon */}
          <div className="error-icon mb-4">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              className="text-danger error-svg"
            >
              <path
                d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="error-icon-pulse" />
          </div>

          {/* Error title with animation */}
          <div className="error-container">
            <h1 className="error-title">
              {'Oops! Something went wrong'.split('').map((char, i) => (
                <span
                  key={i}
                  className={`char ${char === ' ' ? 'space' : ''}`}
                  style={{ '--delay': `${i * 0.1}s` }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
          </div>

          {/* Error message */}
          <p className="text-muted mb-4 error-message">
            We encountered an issue while loading this page. This might be
            temporary, and refreshing the page could solve the problem.
          </p>

          {/* Technical details (collapsible) */}
          {error && (
            <details className="mb-4 error-details">
              <summary className="titleText text-primary cursor-pointer">
                Technical details
              </summary>
              <div className="mt-2 p-3 bg-light rounded text-start error-details-content">
                <code className="text-danger">{error.toString()}</code>
              </div>
            </details>
          )}

          {/* Action buttons */}
          <div className="d-flex justify-content-center gap-3 error-buttons">
            <CustomButton
              isFilled
              title="Refresh Page"
              onClick={onRetry || (() => window.location.reload())}
            />
            <CustomButton
              title="Go to Home"
              onClick={() => {
                window.location.href = '/';
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="error-footer">
        <p>If the problem persists, please contact our support team.</p>
      </div>
    </div>
  );
};

ErrorPage.propTypes = {
  error: PropTypes.oneOfType([
    PropTypes.instanceOf(Error),
    PropTypes.string,
    PropTypes.object,
  ]),
  onRetry: PropTypes.func,
};

ErrorPage.defaultProps = {
  error: null,
  onRetry: () => window.location.reload(),
};

export default ErrorPage;
