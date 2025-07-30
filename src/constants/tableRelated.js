import { FaEdit, FaEye, FaTrash } from 'react-icons/fa';

// Default actions that will be included unless overridden
const DEFAULT_ACTIONS = {
  edit: {
    label: 'Edit',
    icon: <FaEdit />,
    className: 'edit',
  },
  delete: {
    label: 'Delete',
    icon: <FaTrash />,
    className: 'delete',
  },
  view: {
    label: 'View',
    icon: <FaEye />,
    className: 'view',
  },
};

/**
 * Creates a dynamic list of table actions
 * @param {Object} actionsConfig - Configuration for actions
 * @param {Function} [actionsConfig.onEdit] - Edit action handler
 * @param {Function} [actionsConfig.onDelete] - Delete action handler
 * @param {Object} [actionsConfig.customActions] - Additional custom actions
 * @param {Array} [actionsConfig.exclude] - Actions to exclude (e.g., ['delete'])
 * @returns {Array} Array of action objects
 */
export const createTableActions = ({
  onEdit = () => {},
  onDelete = () => {},
  onView = () => {},
  customActions = {},
  exclude = [],
} = {}) => {
  // Start with default actions filtered by exclude list
  const actions = {};

  // Add default actions if not excluded
  if (!exclude.includes('edit')) {
    actions.edit = {
      ...DEFAULT_ACTIONS.edit,
      onClick: (action, row) => onEdit(row, action),
    };
  }

  if (!exclude.includes('delete')) {
    actions.delete = {
      ...DEFAULT_ACTIONS.delete,
      onClick: (action, row) => onDelete(row, action),
    };
  }

  if (!exclude.includes('view')) {
    actions.delete = {
      ...DEFAULT_ACTIONS.view,
      onClick: (action, row) => onView(row, action),
    };
  }

  // Merge custom actions
  const mergedActions = {
    ...actions,
    ...customActions,
  };

  // Convert to array
  return Object.values(mergedActions);
};

// Example usage:
/*
const actions = createTableActions({
  onEdit: (row) => console.log('Editing:', row),
  onDelete: (row) => console.log('Deleting:', row),
  exclude: ['delete'], // Optional: exclude delete action
  customActions: {
    view: {
      label: 'View',
      icon: <FaEye />,
      onClick: (row) => console.log('Viewing:', row),
      className: 'view',
    },
    print: {
      label: 'Print',
      icon: <FaPrint />,
      onClick: (row) => console.log('Printing:', row),
      className: 'print',
    },
  },
});

Basic usage (default actions):
const actions = createTableActions({
  onEdit: (row) => handleEdit(row),
  onDelete: (row) => handleDelete(row),
});

Exclude delete action:
const actions = createTableActions({
  onEdit: (row) => handleEdit(row),
  exclude: ['delete'],
});

Add custom actions:
const actions = createTableActions({
  onEdit: (row) => handleEdit(row),
  customActions: {
    view: {
      label: 'View',
      icon: <FaEye />,
      onClick: (row) => handleView(row),
    },
    print: {
      label: 'Print',
      icon: <FaPrint />,
      onClick: (action, row) => handlePrint(row, action),
    }
  }
});

Only custom actions (no defaults):
const actions = createTableActions({
  exclude: ['edit', 'delete'],
  customActions: {
    preview: {
      label: 'Preview',
      icon: <FaEye />,
      onClick: (row) => handlePreview(row),
    }
  }
});
*/

export const defaultTableActionsList = (
  onClickEdit = () => {},
  onClickDelete = () => {},
) => [
  {
    label: 'Edit',
    icon: <FaEdit />,
    onClick: (action, row) => onClickEdit(row, action),
    className: 'edit',
  },
  {
    label: 'Delete',
    icon: <FaTrash />,
    onClick: (action, row) => onClickDelete(row, action),
    className: 'delete',
  },
];
