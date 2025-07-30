import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  FaChevronDown,
  FaChevronRight,
} from 'react-icons/fa'; // Import icons
import './customAccordion.scss';

const CustomAccordion = ({
  node = {},
  path = '',
  onCollapse = () => {},
  onPermissionChange = () => {},
  onCheck = () => {},
  level = 0,
  hidePermissions = true,
}) => {
  const hasChildren = node.children && Object.keys(node.children).length > 0;
  const checkboxRef = useRef(null);

  // const IconComponent = getIcon(node.menu_name);

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = node.indeterminate || false;
    }
  }, [node.indeterminate]);

  const getBackgroundColor = () => {
    if (level === 0) return 'bg-gradient-primary';
    if (level === 1) return 'bg-gradient-secondary';
    return 'bg-gradient-light';
  };

  const getTextColor = () => {
    if (level === 0) return 'text-white';
    if (level === 1) return 'text-dark';
    return 'text-muted';
  };

  return (
    <div className={`privilege-item mb-2 ${level > 0 ? 'ms-2' : ''}`}>
      <div className={`card border-0 shadow-sm ${getBackgroundColor()}`}>
        <div className="card-body p-3">
          <div className="d-flex align-items-center justify-content-between flex-wrap overflow-hidden">
            <div className="d-flex align-items-center flex-grow-1">
              {hasChildren && (
                <button
                  onClick={() => onCollapse(path)}
                  className={`btn btn-sm btn-outline-light me-3 d-flex align-items-center justify-content-center ${getTextColor()}`}
                  type="button"
                  style={{ width: '32px', height: '32px', border: 'none' }}
                >
                  {node.collapsed ? (
                    <FaChevronRight />
                  ) : (
                    <FaChevronDown />
                  )}
                </button>
              )}

              <div className="form-check d-flex align-items-center me-4">
                <input
                  className="form-check-input me-2"
                  type="checkbox"
                  checked={node.checked || false}
                  onChange={() => onCheck(path)}
                  id={`check-${path}`}
                  ref={checkboxRef}
                  style={{ transform: 'scale(1.2)' }}
                />
                <div className="d-flex align-items-center">
                  <label
                    className={`form-check-label fw-semibold mb-0 ${getTextColor()}`}
                    htmlFor={`check-${path}`}
                    style={{ fontSize: level === 0 ? '1.1rem' : '1rem' }}
                  >
                    {node.menu_name}
                  </label>
                </div>
              </div>
            </div>

            {node.permissions && node.permissions.length > 0 && (
              <div className={`permission-controls d-flex gap-2 ${hidePermissions === true ? 'd-none' : 'd-block'}`}>
                {node.permissions.map((perm) => (
                  <div key={perm.id} className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name={`permission-${path}`}
                      id={`${path}-${perm.id}`}
                      checked={node.access_type?.id === perm.id}
                      onChange={() => onPermissionChange(path, perm)}
                      disabled={!node.checked}
                    />
                    <label
                      className={`form-check-label ms-1 ${getTextColor()} ${
                        !node.checked ? 'opacity-50' : ''
                      }`}
                      htmlFor={`${path}-${perm.id}`}
                      style={{ fontSize: '0.9rem' }}
                    >
                      {perm.label}
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {!node.collapsed && hasChildren && (
        <div className="children-container mt-2">
          {Object.entries(node.children).map(([childKey, childNode]) => {
            const childPath = path ? `${path}.${childKey}` : childKey;
            return (
              <CustomAccordion
                key={childKey}
                node={childNode}
                path={childPath}
                onCheck={onCheck}
                onCollapse={onCollapse}
                onPermissionChange={onPermissionChange}
                level={level + 1}
                hidePermissions={false}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

CustomAccordion.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  node: PropTypes.object,
  path: PropTypes.string,
  onCollapse: PropTypes.func,
  onPermissionChange: PropTypes.func,
  onCheck: PropTypes.func,
  level: PropTypes.number,
  hidePermissions: PropTypes.bool,
};

CustomAccordion.defaultProps = {
  node: {},
  path: '',
  onCollapse: () => {},
  onPermissionChange: () => {},
  onCheck: () => {},
  level: 0,
  hidePermissions: true,
};

export default CustomAccordion;
