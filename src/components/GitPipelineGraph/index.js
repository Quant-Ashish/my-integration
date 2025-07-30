import React, { useCallback, useEffect } from 'react';
import moment from 'moment';
import PropTypes from 'prop-types';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';

const GitPipelineGraph = ({ pipelines, projectName = 'My Project' }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return '#2ea44f'; // Green
      case 'failed':
        return '#cb2431'; // Red
      case 'running':
        return '#dbab09'; // Yellow
      case 'pending':
        return '#959da5'; // Gray
      default:
        return '#6a737d'; // Default gray
    }
  };

  const getStatusBackground = (status) => {
    switch (status) {
      case 'success':
        return '#e3f9ed'; // Light green
      case 'failed':
        return '#ffeef0'; // Light red
      case 'running':
        return '#fff5b1'; // Light yellow
      case 'pending':
        return '#f6f8fa'; // Light gray
      default:
        return '#f6f8fa'; // Default light gray
    }
  };

  const createNodesAndEdges = useCallback(() => {
    if (!pipelines || pipelines.length === 0) {
      setNodes([]);
      setEdges([]);
      return;
    }

    // Sort pipelines by creation date (newest first)
    const sp = [...pipelines].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at),
    );

    // Create project root node
    const projectNode = {
      id: 'project-root',
      data: {
        label: (
          <div style={{ textAlign: 'center' }}>
            <div className="primaryPageTitle">{projectName}</div>
            <div className="gitCodeTitleText">Pipelines</div>
          </div>
        ),
      },
      position: { x: 250, y: 50 },
      style: {
        background: '#f0f0f0',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '15px',
        width: '300px',
      },
    };

    // Create pipeline nodes
    const pipelineNodes = sp.map((pipeline, index) => {
      const statusColor = getStatusColor(pipeline.status);
      const statusBackground = getStatusBackground(pipeline.status);

      return {
        id: pipeline.id.toString(),
        data: {
          label: (
            <div>
              <div className="subSectionTitle">
                Pipeline #
                {pipeline.iid}
              </div>
              <div className="gitBodyText mt-2">
                Status:
                <span
                  style={{
                    color: statusColor,
                    fontWeight: 'bold',
                    marginLeft: '5px',
                  }}
                >
                  {pipeline.status.toUpperCase()}
                </span>
              </div>
              <div className="gitBodyText mt-2">
                Branch:
                <span className="gitCodeTitleTextTwo">{pipeline.ref}</span>
              </div>
              <div className="gitCodeText">
                SHA:
                {pipeline.sha.substring(0, 8)}
              </div>
              <div className="gitCodeText">
                {moment(pipeline.created_at).format('DD/MM/YY HH:mm')}
              </div>
              <div className="gitCodeText">
                <a
                  href={pipeline.web_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Pipeline
                </a>
              </div>
            </div>
          ),
          pipeline,
        },
        position: {
          x: 250,
          y: 150 + index * 200,
        },
        style: {
          background: statusBackground,
          border: `1px solid ${statusColor}`,
          borderRadius: '8px',
          padding: '10px',
          width: '250px',
        },
      };
    });

    // Connect first pipeline to project
    const firstPipelineEdge = {
      id: 'edge-project-to-first-pipeline',
      source: 'project-root',
      target: sp[0]?.id.toString(),
      style: {
        stroke: '#6a737d',
        strokeWidth: 2,
      },
    };

    // Connect pipelines in sequence
    const pipelineEdges = [];

    for (let i = 0; i < sp.length - 1; i += 1) {
      const currentPipeline = sp[i];
      const nextPipeline = sp[i + 1];

      pipelineEdges.push({
        id: `edge-${currentPipeline.id}-to-${nextPipeline.id}`,
        source: currentPipeline.id.toString(),
        target: nextPipeline.id.toString(),
        style: {
          stroke: getStatusColor(currentPipeline.status),
          strokeWidth: 2,
        },
      });
    }

    setNodes([projectNode, ...pipelineNodes]);
    setEdges([firstPipelineEdge, ...pipelineEdges]);
  }, [pipelines, projectName, setNodes, setEdges]);

  useEffect(() => {
    createNodesAndEdges();
  }, [pipelines, createNodesAndEdges]);

  return (
    <div style={{ height: '700px', width: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        fitViewOptions={{ padding: 0.5 }}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};

GitPipelineGraph.propTypes = {
  pipelines: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      iid: PropTypes.number.isRequired,
      sha: PropTypes.string.isRequired,
      ref: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      source: PropTypes.string.isRequired,
      created_at: PropTypes.string.isRequired,
      updated_at: PropTypes.string.isRequired,
      web_url: PropTypes.string.isRequired,
    }),
  ).isRequired,
  projectName: PropTypes.string,
};

GitPipelineGraph.defaultProps = {
  projectName: '',
};

export default GitPipelineGraph;
