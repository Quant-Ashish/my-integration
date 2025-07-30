/* eslint-disable react/forbid-prop-types */
import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
//   MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import ApiNode from './ApiNode';

const nodeTypes = { apiNode: ApiNode };

const ApiFlowBuilder = ({ initialNodes, initialEdges }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  // Implement other functions with proper typing and validation
  const deleteNode = useCallback(
    (id) => {
      setNodes((nds) => nds.filter((node) => node.id !== id));
      setEdges((eds) => eds.filter((edge) => edge.source !== id && edge.target !== id));
    },
    [setNodes, setEdges],
  );

  const updateMethod = useCallback((id) => {
    console.log(id);
  }, []);

  const updateUrl = useCallback((id) => {
    console.log(id);
  }, []);

  const addValidator = useCallback((parentId) => {
    console.log(parentId);
  }, []);

  const addTransformer = useCallback((id) => {
    console.log(id);
  }, []);

  const addChildApi = useCallback((parentId, connectionType = 'sequential') => {
    console.log(parentId, connectionType);
  }, []);

  const addApiNode = useCallback(
    (position = { x: 100, y: 100 }) => {
      const newNode = {
        id: `api-${Date.now()}`,
        type: 'apiNode',
        position,
        data: {
          label: 'New API',
          method: 'GET',
          url: '',
          onDelete: deleteNode,
          onMethodChange: updateMethod,
          onUrlChange: updateUrl,
          onAddValidator: addValidator,
          onAddTransformer: addTransformer,
          onAddChildApi: addChildApi,
        },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [addChildApi, addTransformer, addValidator, deleteNode, setNodes, updateMethod, updateUrl],
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
      <button
        type="button"
        onClick={() => addApiNode()}
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          zIndex: 1000,
        }}
      >
        + Add API
      </button>
    </div>
  );
};

ApiFlowBuilder.propTypes = {
  initialNodes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.string,
      position: PropTypes.shape({
        x: PropTypes.number.isRequired,
        y: PropTypes.number.isRequired,
      }).isRequired,
      data: PropTypes.object,
    }),
  ),
  initialEdges: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      source: PropTypes.string.isRequired,
      target: PropTypes.string.isRequired,
    }),
  ),
};

ApiFlowBuilder.defaultProps = {
  initialNodes: [],
  initialEdges: [],
};

export default ApiFlowBuilder;
