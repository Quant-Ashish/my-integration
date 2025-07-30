import React, { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import PropTypes from 'prop-types';

import { authTypeOtp } from '../constants/authType';
import { ROUTES } from './routes';
import HeaderComponent from '../components/Layout/HeaderPage';
import FooterComponent from '../components/Layout/FooterPage';
import Sidebar from '../components/Layout/Sidebar';

import './PrivateRoutes.scss';

const PrivateRoutes = ({ isAuthenticated, isMfaComplete, lptData }) => {
  const [isSidebar, setIsSideBar] = useState(false);
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }

  if (!isMfaComplete) {
    return (
      <Navigate
        to={authTypeOtp.includes(lptData?.auth_type) ? ROUTES.otp : ROUTES.mfa}
        replace
      />
    );
  }

  return (
    <div className="full-height-wrapper">
      <HeaderComponent isSidebar={isSidebar} setIsSideBar={setIsSideBar} />
      <Sidebar
        isOpen={isSidebar}
        onClose={() => setIsSideBar(false)}
      />
      <main className={`content main-content ${isSidebar ? 'sidebar-open' : ''}`}>
        <div className="d-flex middle-container justify-content-center align-items-center">
          <div className="outletcontent">
            <Outlet />
          </div>
        </div>
      </main>
      <FooterComponent />
    </div>
  );
};

//   return (
//     <div className="body-container">
//       <div className="header-container">
//         <HeaderComponent />
//       </div>
//       <div className="sidebar-container">
//         <SidebarComponent />
//       </div>
//       <div className="main-container">
//         <Outlet />
//       </div>
//       <div className="footer-container">
//         <FooterComponent />
//       </div>
//     </div>
//   );
// };

PrivateRoutes.propTypes = {
  isAuthenticated: PropTypes.bool,
  isMfaComplete: PropTypes.bool,
  // eslint-disable-next-line react/forbid-prop-types
  lptData: PropTypes.object,
};

PrivateRoutes.defaultProps = {
  isAuthenticated: false,
  isMfaComplete: false,
  lptData: null,
};

export default PrivateRoutes;

// import React, { useState } from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import PropTypes from 'prop-types';
// import { authTypeOtp } from '../constants/authType';
// import { ROUTES } from './routes';
// import HeaderComponent from '../components/Layout/HeaderPage';
// import FooterComponent from '../components/Layout/FooterPage';
// import Sidebar from '../components/Layout/Sidebar';
// import './PrivateRoutes.scss';

// const PrivateRoutes = ({ isAuthenticated, isMfaComplete, lptData }) => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   if (!isAuthenticated) {
//     return <Navigate to={ROUTES.login} replace />;
//   }

//   if (!isMfaComplete) {
//     return (
//       <Navigate
//         to={authTypeOtp.includes(lptData?.auth_type) ? ROUTES.otp : ROUTES.mfa}
//         replace
//       />
//     );
//   }

//   return (
//     <div className="app-container">
//       <HeaderComponent
//         isSidebar={isSidebarOpen}
//         setIsSideBar={setIsSidebarOpen}
//       />

//       <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

//       <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : ''}`}>
//         <div className="content-wrapper">
//           <Outlet />
//         </div>
//       </main>

//       <FooterComponent />
//     </div>
//   );
// };

// PrivateRoutes.propTypes = {
//   isAuthenticated: PropTypes.bool,
//   isMfaComplete: PropTypes.bool,
//   // eslint-disable-next-line react/forbid-prop-types
//   lptData: PropTypes.object,
// };

// PrivateRoutes.defaultProps = {
//   isAuthenticated: false,
//   isMfaComplete: false,
//   lptData: null,
// };

// export default PrivateRoutes;
