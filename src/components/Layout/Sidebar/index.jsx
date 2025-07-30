import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

import { ROUTES } from '../../../routes/routes';

import './Sidebar.scss';

const MenuItem = ({
  item, level = 0, onItemClick, currentPath,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.items && item.items.length > 0;
  const navigate = useNavigate();
  const isActive = currentPath === item.route;

  // Auto-expand parent items if child is active
  useEffect(() => {
    if (hasChildren && !isExpanded) {
      const hasActiveChild = item.items.some(
        (child) => child.route === currentPath
          || (child.items
            && child.items.some((subChild) => subChild.route === currentPath)),
      );

      if (hasActiveChild) {
        setIsExpanded(true);
      }
    }
  }, [currentPath, hasChildren, isExpanded, item.items]);

  const handleClick = () => {
    if (isActive) {
      return; // Do nothing if already on this route
    }

    if (hasChildren) {
      setIsExpanded(!isExpanded);
    } else if (item.route) {
      navigate(item.route);
      if (onItemClick) onItemClick();
    } else if (item.onClick) {
      item.onClick();
      if (onItemClick) onItemClick();
    }
  };

  return (
    <li
      className={`menu-item ${hasChildren ? 'has-children' : ''} ${
        isActive ? 'active' : ''
      }`}
    >
      <div
        tabIndex="0"
        role="button"
        className="menu-item-content"
        onKeyDown={() => {}}
        onClick={handleClick}
        style={{ paddingLeft: `${8 + level * 12}px` }}
      >
        <span className="menu-item-text">{item.name}</span>
        {hasChildren && (
          <span className="expand-icon">
            {isExpanded ? (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns=""
              >
                <path
                  d="M19 9L12 16L5 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns=""
              >
                <path
                  d="M9 5L16 12L9 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
        )}
      </div>
      {hasChildren && isExpanded && (
        <ul className="submenu">
          {item.items.map((childItem) => (
            <MenuItem
              key={childItem.id}
              item={childItem}
              level={level + 1}
              onItemClick={onItemClick}
              currentPath={currentPath}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

MenuItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    route: PropTypes.string,
    icon: PropTypes.string,
    onClick: PropTypes.func,
    items: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        route: PropTypes.string,
        onClick: PropTypes.func,
      }),
    ),
  }).isRequired,
  level: PropTypes.number,
  onItemClick: PropTypes.func,
  currentPath: PropTypes.string.isRequired,
};

MenuItem.defaultProps = {
  level: 0,
  onItemClick: null,
};

const Sidebar = ({ isOpen, onClose }) => {
  const [closing, setClosing] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    if (!isOpen) {
      setClosing(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleItemClick = () => {
    // Close sidebar after clicking a menu item (optional)
    handleClose();
  };

  const menuGroups = [
    {
      id: 1,
      name: 'Product Design',
      icon: '',
      items: [
        {
          id: '1.a',
          name: 'GI Expert Designer',
          route: '',
          icon: '',
          items: [
            {
              id: '1.a.a',
              name: 'Option 1',
              route: '/ged/option1',
              items: [
                { id: '1.a.a.a', name: 'Option 1', route: '/ged/option1' },
                { id: '1.a.a.b', name: 'Option 2', route: '/ged/option2' },
                { id: '1.a.a.c', name: 'Option 3', route: '/ged/option3' },
                { id: '1.a.a.d', name: 'Option 4', route: '/ged/option4' },
                { id: '1.a.a.e', name: 'Option 5', route: '/ged/option5' },
              ],
            },
            { id: '1.a.b', name: 'Option 2', route: '/ged/option2' },
            { id: '1.a.c', name: 'Option 3', route: '/ged/option3' },
            { id: '1.a.d', name: 'Option 4', route: '/ged/option4' },
            { id: '1.a.e', name: 'Option 5', route: '/ged/option5' },
          ],
        },
        {
          id: '1.b',
          name: 'LI Expert Designer',
          route: '/led',
          icon: '',
        },
        {
          id: '1.c',
          name: 'Product Modelling',
          route: '/pm',
          icon: '',
        },
        {
          id: '1.d',
          name: 'SPOCK',
          route: '/spock',
          icon: '',
        },
      ],
    },
    {
      id: 2,
      name: 'API & DevOps',
      items: [
        {
          id: '2.a',
          name: 'iComposer',
          route: '',
          icon: '',
        },
        {
          id: '2.b',
          name: 'qConsole',
          route: '/qConsole',
          icon: '',
          items: [
            {
              id: '2.b.a',
              name: 'Integration',
              route: ROUTES?.qConsole?.integration,
            },
            {
              id: '2.b.b',
              name: 'Validator',
              route: ROUTES.qConsole.validator,
            },
            {
              id: '2.b.c',
              name: 'Transformer',
              route: ROUTES.qConsole.transformer,
            },
          ],
        },
        {
          id: '2.c',
          name: 'qTables',
          route: '/qTables',
          icon: '',
          items: [
            {
              id: '2.b.a',
              name: 'Data Table',
              route: ROUTES?.qTables?.dataTable,
            },
            {
              id: '2.b.b',
              name: 'Code Table',
              route: ROUTES.qTables?.codeTable,
            },
          ],
        },
        {
          id: '2.d',
          name: 'API Management',
          route: '',
          icon: '',
        },
        {
          id: '2.e',
          name: 'Predictive AI (trial)',
          route: '',
          icon: '',
        },
        {
          id: '2.f',
          name: 'Generative AI (trial)',
          route: '',
          icon: '',
        },
        {
          id: '2.g',
          name: 'DevOps',
          route: '',
          icon: '',
        },
        {
          id: '2.h',
          name: 'Monitor',
          route: '',
          icon: '',
        },
        {
          id: '2.i',
          name: 'Configcenter',
          route: '',
          icon: '',
        },
      ],
    },
    {
      id: 3,
      name: 'User Privilege',
      items: [
        {
          id: '3.a',
          name: 'Branch',
          route: ROUTES?.userPrivilege?.branch,
          icon: '',
        },
        {
          id: '3.b',
          name: 'User Management',
          route: ROUTES?.userPrivilege?.userManagement,
          icon: '',
        },
        {
          id: '3.c',
          name: 'Role Management',
          route: ROUTES?.userPrivilege?.roleManagement,
          icon: '',
        },
        {
          id: '3.d',
          name: 'Permission',
          route: ROUTES?.userPrivilege?.permission,
          icon: '',
        },
        {
          id: '3.e',
          name: 'Common API Allowlist',
          route: ROUTES?.userPrivilege?.commonApiAllowlist,
          icon: '',
        },
        {
          id: '3.f',
          name: 'Subsystem Menu Management',
          route: ROUTES?.userPrivilege?.subsystemMenuManagement,
          icon: '',
        },
      ],
    },
    {
      id: 4,
      name: 'Management',
      items: [
        {
          id: '4.a',
          name: 'Tenant Management',
          route: '',
          icon: '',
        },
        {
          id: '4.b',
          name: 'Tracker Management',
          route: '',
          icon: '',
        },
        {
          id: '4.c',
          name: 'Release',
          route: '',
          icon: '',
        },
        {
          id: '4.d',
          name: 'Platform Release Schedule',
          route: '',
          icon: '',
        },
        {
          id: '4.e',
          name: 'Audit Service',
          route: '',
          icon: '',
        },
      ],
    },
  ];

  if (!isOpen && !closing) return null;

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen && !closing ? 'active' : ''}`}
        onClick={handleClose}
        role="button"
        tabIndex={0}
        aria-label="Close sidebar"
        onKeyDown={(e) => e.key === 'Enter' && handleClose()}
      />
      <div
        className={`sidebar ${isOpen && !closing ? 'open' : ''} ${
          closing ? 'closing' : ''
        }`}
      >
        <div className="sidebar-header">
          <button
            type="button"
            className="close-btn"
            onClick={handleClose}
            aria-label="Close sidebar"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns=""
            >
              <path
                d="M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="sidebar-content">
          <div className="sidebar-scrollable">
            {menuGroups.map((group, index) => (
              <div key={group?.id} className="menu-group">
                <div className="group-title sidebarGroupTitleText">
                  {group?.name || ''}
                </div>
                <ul className="menu-items">
                  {group.items.map((item) => (
                    <MenuItem
                      key={item.id}
                      item={item}
                      onItemClick={handleItemClick}
                      currentPath={currentPath}
                    />
                  ))}
                </ul>
                {index < menuGroups.length - 1 && (
                  <hr className="group-divider" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

Sidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Sidebar;
