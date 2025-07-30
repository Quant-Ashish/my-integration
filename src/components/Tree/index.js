import PropTypes from 'prop-types';
import { useState } from 'react';

const TreeNode = ({ node }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasChildren = node.children && node.children.length > 0;

  return (
    <li style={{ listStyleType: 'none', marginLeft: '15px' }}>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
        style={{
          display: 'flex',
          alignItems: 'center',
          cursor: hasChildren ? 'pointer' : 'default',
        }}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        {hasChildren && (
          <span style={{ marginRight: '5px' }}>{isExpanded ? '▼' : '▶'}</span>
        )}
        {node.type === 'folder' ? '📁' : '📄'} {node.name}
      </div>
      {hasChildren && isExpanded && (
        <ul style={{ paddingLeft: '20px' }}>
          {node.children.map((childNode) => (
            <TreeNode key={childNode.id} node={childNode} />
          ))}
        </ul>
      )}
    </li>
  );
};

TreeNode.prototype = {
  node: PropTypes.node,
};

TreeNode.defaultProps = {
  node: null,
};


const TreeView = ({ data }) => (
  <div>
    <ul style={{ paddingLeft: '0' }}>
      {data.map((node) => (
        <TreeNode key={node.id} node={node} />
      ))}
    </ul>
  </div>
);

// Usage example:
const fileData = [
  {
    id: '1',
    name: 'Documents',
    type: 'folder',
    children: [
      {
        id: '2',
        name: 'Work',
        type: 'folder',
        children: [
          { id: '3', name: 'project1.docx', type: 'file' },
          { id: '4', name: 'project2.docx', type: 'file' },
        ],
      },
      { id: '5', name: 'resume.pdf', type: 'file' },
    ],
  },
  {
    id: '6',
    name: 'Pictures',
    type: 'folder',
    children: [{ id: '7', name: 'vacation.jpg', type: 'file' }],
  },
];

const App = () => <TreeView data={fileData} />;

export default App;
