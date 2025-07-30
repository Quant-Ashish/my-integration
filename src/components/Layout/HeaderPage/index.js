import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaBars,
  FaChevronDown,
  FaSearch,
  FaTimes,
  FaUser,
  FaBell,
} from 'react-icons/fa';
import moment from 'moment/moment';
import PropTypes from 'prop-types';

import { headerJson } from '../../../json/Header';
import { loadFromStorage } from '../../../helpers/commonValue';
import { StorageKeys } from '../../../store/storageKeys';
import profileImage from '../../../assets/images/updated/profile.png';

import './HeaderPage.scss';

const iconMap = {
  FaBars: <FaBars />,
  FaTimes: <FaTimes />,
  FaChevronDown: <FaChevronDown />,
  FaSearch: <FaSearch />,
  FaUser: <FaUser />,
  FaBell: <FaBell />,
};

const HeaderComponent = ({
  isSidebar = false,
  setIsSideBar,
  config = headerJson,
}) => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState(null);
  const currentDate = useMemo(() => new Date(), []);

  const styles = config?.styles;

  useEffect(() => {
    const ud = loadFromStorage(StorageKeys?.U_D);
    setUserDetails(ud);
  }, []);

  return (
    <header
      className="header"
      style={{
        color: styles?.textColor,
      }}
    >
      <nav className="nav">
        <div className="d-flex align-items-center justify-content-between toggelDiv">
          <button
            type="button"
            className="menu-toggle"
            onClick={() => {
              setIsSideBar(!isSidebar);
            }}
            // style={{ color: styles.textColor }}
          >
            {isSidebar
              ? iconMap[config?.icons?.menuOpen]
              : iconMap[config?.icons?.menuClosed]}
          </button>
          <div
            role="button"
            tabIndex="0"
            // className="logo"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(headerJson?.logo?.navigateTo)}
            onKeyDown={() => {}}
          >
            <img
              src={config?.logo?.logourl}
              alt={config?.logo?.alt}
              width={config?.logo?.width}
              height={config?.logo?.height}
            />
          </div>

          {/* <ul className={`nav-list ${menuOpen ? 'open' : ''}`}>
            {sideBar.menuItems?.map((item) => (
              <li key={item?.id}>
                <div className="list-dropdown">
                  <a href={item.href} className="listColor">
                    {item.label}
                  </a>
                  {item?.hasDropdown && iconMap[headerJson?.icons?.dropdown]}
                </div>
              </li>
            ))}
          </ul> */}
        </div>
        <div className="header-right">
          {config.rightHeader.map((item) => {
            if (item?.type === 'times') {
              return (
                <div
                  key={item?.id}
                  className="d-flex justify-content-end text-end"
                >
                  <div>
                    <div className="timeText">
                      {currentDate ? moment(currentDate).format('h:mm A') : ''}
                    </div>
                    <div className="timeText">
                      {currentDate
                        ? moment(currentDate).format('DD/MM/YYYY ')
                        : ''}
                    </div>
                  </div>
                </div>
              );
            }

            if (item?.type === 'icon') {
              return (
                <div
                  key={item?.id}
                  role="button"
                  tabIndex="0"
                  className="header-icon"
                  onClick={() => navigate(item?.navigateTo)}
                  onKeyDown={() => {}}
                >
                  {iconMap[item.icon]}
                </div>
              );
            }
            if (item?.type === 'navtext') {
              return (
                <div key={item?.id} className="header-icon">
                  {item?.text}
                </div>
              );
            }

            if (item?.type === 'language') {
              return (
                <div
                  key={item?.id}
                  className="d-flex justify-content-end text-end"
                >
                  <div>
                    <div className="matertext">
                      {userDetails?.user_name || 'User'}
                    </div>
                    <div className="admintext">
                      {userDetails?.user_role || 'Super Admin'}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <img
                key={item?.id}
                // src={userDetails?.profile_pic || profileImage}
                src={profileImage}
                alt="profilImage"
                height="44px"
                width="44px"
              />
            );
          })}
        </div>
      </nav>
    </header>
  );
};

HeaderComponent.propTypes = {
  isSidebar: PropTypes.bool,
  setIsSideBar: PropTypes.node.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  config: PropTypes.object,
};

HeaderComponent.defaultProps = {
  isSidebar: false,
  config: headerJson,
};

export default HeaderComponent;
