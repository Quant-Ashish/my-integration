import React, { useState, useCallback, useEffect } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  Background,
  Controls,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { loadFromStorage, saveToStorage } from '../../helpers/commonValue';
import BoxNode from '../BoxNode';
import TabbedConfigurator from '../TabbedConfigurator';

const nodeTypes = {
  boxNode: BoxNode,
};

const ApiFlowScreen = () => {
  const savedFlow = loadFromStorage('apiNode');

  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [apiConfigMap, setApiConfigMap] = useState({});

  const [nodes, setNodes] = useState(savedFlow?.nodes || []);
  const [edges, setEdges] = useState(savedFlow?.edges || []);

  useEffect(() => {
    const flow = { nodes, edges };
    saveToStorage(flow, 'apiNode');
  }, [nodes, edges]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => [...nds, ...changes]),
    [],
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => [...eds, ...changes]),
    [],
  );

  const onConnect = useCallback(
    (params) => {
      const sourceNode = nodes.find((n) => n.id === params.source);
      const targetNode = nodes.find((n) => n.id === params.target);

      // Prevent backward or circular connections in sequential flows
      if (
        sourceNode
        && targetNode
        && sourceNode.data.type === 'sequential'
        && targetNode.data.type === 'sequential'
      ) {
        const alreadyLinked = edges.some(
          (e) => e.source === params.source && e.target === params.target,
        );
        const backwardLink = edges.some(
          (e) => e.source === params.target && e.target === params.source,
        );
        if (alreadyLinked || backwardLink) {
          alert('Invalid sequential connection.');
          return;
        }
      }
      setEdges((eds) => addEdge(params, eds));
    },
    [nodes, edges],
  );

  const handleBoxClick = (event, node) => {
    setSelectedNode(node);
    setPopupVisible(true);
  };

  const handleSave = () => {
    setPopupVisible(false);
  };

  const handleConfigChange = (key, value) => {
    setApiConfigMap((prev) => ({
      ...prev,
      [selectedNode.id]: {
        ...prev[selectedNode.id],
        [key]: value,
      },
    }));
  };

  const handleAddNode = (sequenceType = 'sequential') => {
    const id = `${+new Date()}`;
    const newNode = {
      id,
      type: 'boxNode',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: `API ${id}`,
        type: sequenceType,
        validator: '',
        transformer: '',
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const handleExport = () => {
    const dataStr = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify({ nodes, edges, apiConfigMap }, null, 2),
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'flow-export.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImport = (event) => {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      try {
        const flow = JSON.parse(fileReader.result);
        if (flow.nodes && flow.edges) {
          setNodes(flow.nodes);
          setEdges(flow.edges);
          setApiConfigMap(flow.apiConfigMap || {});
        }
      } catch (err) {
        alert('Invalid JSON file.');
      }
    };
    fileReader.readAsText(event.target.files[0]);
  };

  return (
    <ReactFlowProvider>
      <div style={{ height: '90vh', width: '100%' }}>
        <div style={{ padding: '0.5rem', display: 'flex', gap: '1rem' }}>
          <button
            type="button"
            onClick={() => handleAddNode('sequential')}
            className="btn btn-primary"
          >
            Add Sequential API
          </button>
          <button
            type="button"
            onClick={() => handleAddNode('parallel')}
            className="btn btn-info"
          >
            Add Parallel API
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="btn btn-secondary"
          >
            Export JSON
          </button>
          <label htmlFor="import-file" className="btn btn-outline-secondary">
            Import JSON
            <input
              id="import-file"
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleImport}
            />
          </label>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={handleBoxClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background gap={16} />
        </ReactFlow>

        <TabbedConfigurator
          show={popupVisible}
          onHide={() => setPopupVisible(false)}
          title={selectedNode?.data.label || ''}
          config={
            apiConfigMap[selectedNode?.id] || {
              method: 'POST',
              host: '',
              url: '',
              encoding: 'json',
              validator: '',
              transformer: '',
              orderAfter: '',
            }
          }
          nodeOptions={nodes
            .map((node) => ({ label: node?.data?.label || '', value: node?.id || '' }))
            .filter((n) => n.value !== selectedNode?.id)}
          onSave={handleSave}
          onChange={handleConfigChange}
        />
      </div>
    </ReactFlowProvider>
  );
};

export default ApiFlowScreen;
