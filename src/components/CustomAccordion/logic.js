import { useCallback, useEffect, useState } from 'react';

const PrivilegeLogic = ({ privilege }) => {
  const [data, setData] = useState(privilege);
  // const [message, setMessage] = useState('');

  const clone = useCallback((obj) => JSON.parse(JSON.stringify(obj)), []);

  const getNodeByPath = useCallback((obj, pathArray) => {
    let current = obj;
    for (let i = 0; i < pathArray.length; i += 1) {
      const key = pathArray[i];
      if (current?.children?.[key]) {
        current = current.children[key];
      } else if (current?.[key]) {
        current = current[key];
      } else {
        return null;
      }
    }
    return current;
  }, []);

  // Helper function to find the default permission (read or first available)
  const getDefaultPermission = useCallback((permissions) => {
    if (!permissions || permissions.length === 0) return null;

    // Try to find 'read' permission (case-insensitive)
    const readPermission = permissions.find((p) => p.label && p.label.toLowerCase() === 'read');

    return readPermission || permissions[0];
  }, []);

  const setChildrenCheckedRecursive = useCallback((node, checked) => {
    if (node.children) {
      Object.values(node.children).forEach((child) => {
        const selectedChild = child;
        selectedChild.checked = checked;
        selectedChild.access_type = checked && selectedChild.permissions
          && selectedChild.permissions.length > 0
          ? getDefaultPermission(selectedChild.permissions)
          : null;
        setChildrenCheckedRecursive(selectedChild, checked);
      });
    }
  }, [getDefaultPermission]);

  const getCommonSelectedPermission = useCallback((children) => {
    if (!children || Object.keys(children).length === 0) return null;
    const selectedPermissions = Object.values(children).map(
      (c) => c.access_type,
    );
    const first = selectedPermissions[0];
    return selectedPermissions.every((permission) => permission
      && first && permission.id === first.id) ? first : null;
  }, []);

  const updateParentStateRecursive = useCallback((tree, pathArray) => {
    if (pathArray.length === 0) return;

    const parentPathArray = pathArray.slice(0, -1);
    const parentNode = getNodeByPath(tree, parentPathArray);

    if (parentNode && parentNode.children) {
      const children = Object.values(parentNode.children);
      const checkedChildren = children.filter((c) => c.checked);
      const allChecked = children.length > 0 && checkedChildren.length === children.length;
      const someChecked = checkedChildren.length > 0;

      parentNode.checked = someChecked;
      parentNode.indeterminate = someChecked && !allChecked;

      if (someChecked) {
        const commonPermission = getCommonSelectedPermission(parentNode.children);

        if (commonPermission && parentNode.permissions?.some(
          (perm) => perm.id === commonPermission.id,
        )) {
          parentNode.access_type = commonPermission;
        } else if (!parentNode.access_type && parentNode.permissions?.length > 0) {
          // Fixed: Use getDefaultPermission helper
          parentNode.access_type = getDefaultPermission(parentNode.permissions);
        }
      } else {
        parentNode.access_type = null;
        parentNode.indeterminate = false;
      }

      updateParentStateRecursive(tree, parentPathArray);
    }
  }, [getNodeByPath, getCommonSelectedPermission, getDefaultPermission]);

  const collapseSiblings = useCallback((updated, pathArray, currentNodeKey) => {
    const parentPathArray = pathArray.slice(0, -1);
    const parentNode = getNodeByPath(updated, parentPathArray);

    if (parentNode?.children) {
      Object.keys(parentNode.children).forEach((siblingKey) => {
        if (siblingKey !== currentNodeKey) {
          const sibling = parentNode.children[siblingKey];
          if (sibling && Object.prototype.hasOwnProperty.call(sibling, 'collapsed')) {
            sibling.collapsed = true;
          }
        }
      });
    }
  }, [getNodeByPath]);

  const toggleCollapse = useCallback((path) => {
    const pathArray = path.split('.');
    setData((prevData) => {
      const updated = clone(prevData);
      const node = getNodeByPath(updated, pathArray);

      if (node) {
        const wasCollapsed = node.collapsed;
        node.collapsed = !node.collapsed;

        // If this is a top-level parent (pathArray.length === 1) and it's being opened
        if (pathArray.length === 1 && wasCollapsed && !node.collapsed) {
          // Close all other top-level parents
          Object.keys(updated).forEach((key) => {
            if (key !== pathArray[0] && updated[key] && typeof updated[key] === 'object') {
              updated[key].collapsed = true;
            }
          });
        } else if (wasCollapsed && !node.collapsed) {
          const currentNodeKey = pathArray[pathArray.length - 1];
          collapseSiblings(updated, pathArray, currentNodeKey);
        }
      }

      return updated;
    });
  }, [clone, getNodeByPath, collapseSiblings]);

  const toggleCheck = useCallback((path) => {
    const pathArray = path.split('.');
    setData((prevData) => {
      const updated = clone(prevData);
      const node = getNodeByPath(updated, pathArray);

      if (node) {
        const newChecked = !node.checked;
        node.checked = newChecked;
        node.indeterminate = false;
        node.access_type = newChecked && node.permissions?.length > 0
          ? getDefaultPermission(node.permissions)
          : null;

        setChildrenCheckedRecursive(node, newChecked);

        // Auto-check parents when child is checked
        if (newChecked) {
          for (let i = pathArray.length - 1; i > 0; i -= 1) {
            const parentPath = pathArray.slice(0, i);
            const parentNode = getNodeByPath(updated, parentPath);
            if (parentNode) {
              parentNode.checked = true;
              if (!parentNode.access_type && parentNode.permissions?.length > 0) {
                parentNode.access_type = getDefaultPermission(parentNode.permissions);
              }
            }
          }
        }

        updateParentStateRecursive(updated, pathArray);
      }

      return updated;
    });
  }, [
    clone,
    getNodeByPath,
    setChildrenCheckedRecursive,
    updateParentStateRecursive,
    getDefaultPermission,
  ]);

  const handlePermissionChange = useCallback((path, value) => {
    const pathArray = path.split('.');

    setData((prevData) => {
      const updated = clone(prevData);
      const node = getNodeByPath(updated, pathArray);

      if (node) {
        node.checked = true;
        node.access_type = value;
        node.indeterminate = false;
      }

      // Auto-check and set default permissions for parents
      let currentPath = [...pathArray];
      while (currentPath.length > 1) {
        currentPath = currentPath.slice(0, -1);
        const parentNode = getNodeByPath(updated, currentPath);
        if (parentNode) {
          parentNode.checked = true;

          if (!parentNode.access_type && parentNode.permissions?.length > 0) {
            parentNode.access_type = getDefaultPermission(parentNode.permissions);
          }
        }
      }

      updateParentStateRecursive(updated, pathArray);
      return updated;
    });
  }, [clone, getNodeByPath, updateParentStateRecursive, getDefaultPermission]);

  const handleSubmit = useCallback(() => {
    const cleanData = clone(data);

    const extractCheckedItems = (node) => {
      const result = [];

      // If current node is checked, add it to result
      if (node.checked && node.access_type) {
        result.push({
          id: node.id,
          access_type: typeof node.access_type === 'string'
            ? node.access_type
            : node.access_type.label,
        });
      }

      // Recursively process children if they exist
      if (node.children) {
        Object.values(node.children).forEach((child) => {
          result.push(...extractCheckedItems(child));
        });
      }
      return result;
    };

    const flattenedData = [];

    // Process each top-level node
    Object.values(cleanData).forEach((node) => {
      flattenedData.push(...extractCheckedItems(node));
    });
    return flattenedData;
  }, [data, clone]);

  useEffect(() => {
    if (!privilege) return;

    // Helper function to normalize data structure on initial load
    const normalizeNode = (node) => {
      const normalized = { ...node };

      // If access_type is a string, convert it to the corresponding permission object
      if (typeof normalized.access_type === 'string' && normalized.permissions) {
        const matchingPermission = normalized.permissions.find(
          (p) => p.label.toLowerCase() === normalized.access_type.toLowerCase(),
        );
        normalized.access_type = matchingPermission || null;
      }

      // Recursively normalize children
      if (normalized.children) {
        if (Array.isArray(normalized.children)) {
          // Handle array format
          normalized.children = normalized.children.reduce((acc, child, index) => {
            acc[index] = normalizeNode(child);
            return acc;
          }, {});
        } else {
          // Handle object format
          Object.keys(normalized.children).forEach((key) => {
            normalized.children[key] = normalizeNode(normalized.children[key]);
          });
        }
      }

      return normalized;
    };

    // eslint-disable-next-line no-shadow
    const normalizeData = (data) => {
      if (Array.isArray(data)) {
        return data.reduce((acc, item, index) => {
          acc[index] = normalizeNode(item);
          return acc;
        }, {});
      } if (typeof data === 'object' && data !== null) {
        const normalized = {};
        Object.keys(data).forEach((key) => {
          normalized[key] = normalizeNode(data[key]);
        });
        return normalized;
      }

      return data;
    };

    const normalizedData = normalizeData(privilege);
    setData(normalizedData);
  }, [privilege]);

  return {
    data,
    toggleCollapse,
    toggleCheck,
    handlePermissionChange,
    handleSubmit,
  };
};

export default PrivilegeLogic;
