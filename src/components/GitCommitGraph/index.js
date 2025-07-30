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

const GitCommitGraph = ({ commits, projectName = 'My Project' }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const createNodesAndEdges = useCallback(() => {
    if (!commits || commits.length === 0) {
      setNodes([]);
      setEdges([]);
      return;
    }

    // Create project root node
    const projectNode = {
      id: 'project-root',
      data: {
        label: (
          <div style={{ textAlign: 'center' }}>
            <div className="primaryPageTitle">{projectName}</div>
            <div className="gitCodeTitleText">Repository</div>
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

    // Sort commits by date (oldest first)
    const sc = [...commits].sort((a, b) => new Date(a.authored_date) - new Date(b.authored_date));

    // Create commit nodes
    const commitNodes = sc.map((commit, index) => {
      const isMergeCommit = commit.parent_ids?.length > 1;

      return {
        id: commit.short_id,
        data: {
          label: (
            <div>
              <div className="subSectionTitle">{commit.title}</div>
              <div className="gitBodyText mt-2">
                Author:
                {' '}
                <span className="gitCodeTitleTextTwo">
                  {`${commit.author_name} <${commit.author_email}>`}
                </span>
              </div>
              <div className="gitCodeText">{commit.short_id}</div>
              <div className="gitCodeText">
                {moment(commit.authored_date).format('DD/MM/YY (dddd)')}
              </div>
              {isMergeCommit && (
                <div className="gitCodeText" style={{ color: '#ff6b6b' }}>
                  Merge commit
                </div>
              )}
            </div>
          ),
          commit,
        },
        position: {
          x: 250,
          y: 150 + (index * 200),
        },
        style: {
          background: isMergeCommit ? '#ffe8e8' : '#e3f9ed',
          border: isMergeCommit ? '1px solid #ff6b6b' : '1px solid #2ea44f',
          borderRadius: '8px',
          padding: '10px',
          width: '250px',
        },
      };
    });

    // Connect first commit to project
    const firstCommitEdge = {
      id: 'edge-project-to-first-commit',
      source: 'project-root',
      target: sc[0]?.short_id,
      style: {
        stroke: '#2ea44f',
        strokeWidth: 2,
      },
    };

    // Connect commits in sequence
    const commitEdges = [];
    for (let i = 0; i < sc.length - 1; i += 1) {
      const currentCommit = sc[i];
      const nextCommit = sc[i + 1];

      // Check if next commit is a child of current commit
      if (nextCommit.parent_ids?.includes(currentCommit.id)) {
        commitEdges.push({
          id: `edge-${currentCommit.short_id}-to-${nextCommit.short_id}`,
          source: currentCommit.short_id,
          target: nextCommit.short_id,
          style: {
            stroke: '#2ea44f',
            strokeWidth: 2,
          },
        });
      } else {
        // Handle merge commits or other relationships
        commitEdges.push({
          id: `edge-${currentCommit.short_id}-to-${nextCommit.short_id}`,
          source: currentCommit.short_id,
          target: nextCommit.short_id,
          animated: true,
          style: {
            stroke: '#58a6ff',
            strokeDasharray: '5,5',
          },
        });
      }
    }

    // Additional edges for merge commit parents
    const mergeEdges = [];
    sc.forEach((commit) => {
      if (commit.parent_ids?.length > 1) {
        // This is a merge commit - connect to all parents
        commit.parent_ids.forEach((parentId) => {
          const parentCommit = sc.find((c) => c.id === parentId);
          if (parentCommit) {
            mergeEdges.push({
              id: `edge-${parentCommit.short_id}-to-${commit.short_id}-merge`,
              source: parentCommit.short_id,
              target: commit.short_id,
              animated: true,
              style: {
                stroke: '#ff6b6b',
                strokeDasharray: '5,5',
              },
            });
          }
        });
      }
    });

    setNodes([projectNode, ...commitNodes]);
    setEdges([firstCommitEdge, ...commitEdges, ...mergeEdges]);
  }, [commits, projectName, setNodes, setEdges]);

  useEffect(() => {
    createNodesAndEdges();
  }, [commits, createNodesAndEdges]);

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

GitCommitGraph.propTypes = {
  commits: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      short_id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      message: PropTypes.string,
      author_name: PropTypes.string.isRequired,
      author_email: PropTypes.string.isRequired,
      authored_date: PropTypes.string.isRequired,
      parent_ids: PropTypes.arrayOf(PropTypes.string),
      web_url: PropTypes.string,
    }),
  ).isRequired,
  projectName: PropTypes.string,
};

GitCommitGraph.defaultProps = {
  projectName: '',
};

export default GitCommitGraph;
