import React from 'react';
import PropTypes from 'prop-types';

import ErrorPage from '../components/ErrorPage';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    const { onError } = this.props;
    // // Update state with error details
    // this.setState({ error, errorInfo });

    // if (onError) {
    //   onError(error, errorInfo);
    // }

    // Handle chunk loading error
    if (error.name === 'ChunkLoadError') {
      this.setState({
        hasError: true,
        error: new Error(
          'Failed to load application resources. Please check your network and try again.',
        ),
        errorInfo,
      });
      return;
    }

    // Other errors
    this.setState({ hasError: true, error, errorInfo });
    if (onError) {
      onError(error, errorInfo);
    }
  }

  render() {
    const { hasError, error, errorInfo } = this.state;
    const { children } = this.props;

    if (hasError) {
      return <ErrorPage error={error} errorInfo={errorInfo} />;
    }

    return children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  onError: PropTypes.func,
};

ErrorBoundary.defaultProps = {
  onError: null,
};

export default ErrorBoundary;
