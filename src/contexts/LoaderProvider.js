import React, { useMemo, useState } from 'react';
import Lottie from 'react-lottie';
import PropTypes from 'prop-types';

import Loader from '../assets/animations/loader.json';

const LoaderContext = React.createContext({});

export const useLoader = () => React.useContext(LoaderContext);

const LoaderProvider = ({ children }) => {
  const [showLoader, setShowLoader] = useState(false);

  const customProps = useMemo(() => ({
    showLoader,
    setShowLoader,
  }), [showLoader]);

  return (
    <LoaderContext.Provider
      value={customProps}
    >
      {Boolean(showLoader) && (
        <div
          style={{
            display: 'flex',
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: 0,
            top: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            width: '100%',
            pageheight: '100%',
            zIndex: 99999,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Lottie
            options={{
              loop: true,
              autoplay: true,
              animationData: Loader,
              rendererSettings: {
                preserveAspectRatio: 'xMidYMid slice',
              },
            }}
            height={300}
            width={300}
          />
          {/* <div id="activity-indicator" style={{ width: 200, height: 200 }} /> */}
        </div>
      )}

      {children}
    </LoaderContext.Provider>
  );
};

LoaderProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default LoaderProvider;
