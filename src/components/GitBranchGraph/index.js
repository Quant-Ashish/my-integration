import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { useSearchParams } from 'react-router-dom';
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

import { a256 } from '../../helpers/commonValue';
// import { useLoader } from '../../contexts/LoaderProvider';
import useAPI from '../../apis/ApiList';
import './GitBranchGraph.scss'; // Create this file for animations

const GitBranchGraph = ({ branches, projectName = 'My Project' }) => {
  const [searchParams] = useSearchParams();
  const piId = searchParams.get('pi');
  const decPiId = piId ? a256(piId, 'dec', false) : '';
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [activeBranch, setActiveBranch] = useState(null);
  const [pipelineStatus, setPipelineStatus] = useState('');

  // API hooks
  const { createPipeline } = useAPI();
  // const { setShowLoader } = useLoader();

  // Refs for stable function references
  const pipelineRef = useRef({
    func: createPipeline,
    currentId: decPiId,
  });

  const createPipelineForSelectedBranch = useCallback(
    async (selectedBranch) => {
      const { func, currentId } = pipelineRef.current;

      if (!currentId) return;

      setActiveBranch(selectedBranch);
      setPipelineStatus('loading');
      // setShowLoader(true);

      try {
        const response = await func(currentId, selectedBranch);

        // Safely handle the response
        let responseData;
        try {
          // responseData = response?.json ? await response.json() : response;
          // console.log('API Response:', responseData); // Debug log
        } catch (e) {
          // console.warn('Failed to parse response:', e);
          // responseData = response;
        }

        // Check if responseData is an object with base property
        if (
          responseData
          && typeof responseData === 'object'
          && 'base' in responseData
        ) {
          // console.warn('Received object with base property:', responseData);
          // Handle this specific case - perhaps you want to use responseData.base.someProperty?
          responseData = responseData.base; // Or whatever property you need
        }

        if (response?.ok) {
          setPipelineStatus('success');
        } else {
          setPipelineStatus('error');
        }
      } catch (error) {
        setPipelineStatus('error');
      } finally {
        // setShowLoader(false);
        // Clear status after delay
        setTimeout(() => setPipelineStatus(null), 3000);
      }
    },
    [],
  );

  const createNodesAndEdges = useCallback(() => {
    if (!branches || branches.length === 0) {
      setNodes([]);
      setEdges([]);
      return;
    }

    // Find default branch
    const defaultBranch = branches.find((branch) => branch?.default) || branches[0];
    const otherBranches = branches.filter(
      (branch) => branch?.name !== defaultBranch.name,
    );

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

    const handleOnBranchSelection = async (selectedBranch) => {
      await createPipelineForSelectedBranch(selectedBranch?.name);
    };

    // Create default branch node (positioned directly below project)
    const defaultBranchNode = {
      id: defaultBranch.name,
      data: {
        label: (
          <div>
            <div
              tabIndex={0}
              onKeyPress={() => {}}
              role="button"
              onClick={() => handleOnBranchSelection(defaultBranch)}
            >
              <div className="subSectionTitle">{defaultBranch.name}</div>
              <div className="gitBodyText mt-2">
                Created By:
                {' '}
                <span className="gitCodeTitleTextTwo">
                  {`${defaultBranch.commit.author_name} <${defaultBranch.commit.author_email}>`}
                </span>
              </div>
              <div className="gitCodeText">{defaultBranch.commit.short_id}</div>
              <div className="gitCodeText">
                {moment(defaultBranch.commit.authored_date).format(
                  'DD/MM/YY (dddd)',
                )}
              </div>
            </div>
            {activeBranch === defaultBranch.name && pipelineStatus && (
              <div className={`pipeline-status ${pipelineStatus}`}>
                {pipelineStatus === 'loading' && (
                  <div className="loading-animation">
                    <div className="dot-flashing" />
                  </div>
                )}
                {pipelineStatus === 'success' && (
                  <div className="success-animation">
                    <svg className="checkmark" viewBox="0 0 52 52">
                      <circle
                        className="checkmark__circle"
                        cx="26"
                        cy="26"
                        r="25"
                        fill="none"
                      />
                      <path
                        className="checkmark__check"
                        fill="none"
                        d="M14.1 27.2l7.1 7.2 16.7-16.8"
                      />
                    </svg>
                    <span>Pipeline created!</span>
                  </div>
                )}
                {pipelineStatus === 'error' && (
                  <div className="error-animation">
                    <svg className="crossmark" viewBox="0 0 52 52">
                      <circle
                        className="crossmark__circle"
                        cx="26"
                        cy="26"
                        r="25"
                        fill="none"
                      />
                      <path
                        className="crossmark__cross"
                        fill="none"
                        d="M16 16 36 36 M36 16 16 36"
                      />
                    </svg>
                    <span>Pipeline failed!</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ),
        commit: defaultBranch.commit,
      },
      position: {
        x: 250, // Centered below project
        y: 200,
      },
      style: {
        background: '#e3f9ed',
        border: '1px solid #2ea44f',
        borderRadius: '8px',
        padding: '10px',
        width: '200px',
      },
    };

    // Create other branch nodes (positioned below default branch)
    const otherBranchNodes = otherBranches.map((branch, index) => ({
      id: branch?.name || '',
      data: {
        label: (
          <div>
            <div
              tabIndex={0}
              onKeyPress={() => {}}
              role="button"
              onClick={() => handleOnBranchSelection(branch)}
            >
              <div className="subSectionTitle">{`"${branch?.name || ''}"`}</div>
              <div className="gitBodyText mt-2">
                Created By:
                {' '}
                <span className="gitCodeTitleTextTwo">
                  {`${branch.commit.author_name} <${
                    branch?.commit?.author_email || ''
                  }>`}
                </span>
              </div>
              <div className="gitCodeText">
                {branch?.commit?.short_id || ''}
              </div>
              <div className="gitCodeText">
                {branch?.commit?.authored_date
                  ? moment(branch.commit.authored_date).format(
                    'DD/MM/YY (dddd)',
                  )
                  : ''}
              </div>
            </div>
            {activeBranch === branch.name && pipelineStatus && (
              <div className={`pipeline-status ${pipelineStatus}`}>
                {pipelineStatus === 'loading' && (
                  <div className="loading-animation">
                    <div className="dot-flashing" />
                  </div>
                )}
                {pipelineStatus === 'success' && (
                  <div className="success-animation">
                    <svg className="checkmark" viewBox="0 0 52 52">
                      <circle
                        className="checkmark__circle"
                        cx="26"
                        cy="26"
                        r="25"
                        fill="none"
                      />
                      <path
                        className="checkmark__check"
                        fill="none"
                        d="M14.1 27.2l7.1 7.2 16.7-16.8"
                      />
                    </svg>
                    <span>Pipeline created!</span>
                  </div>
                )}
                {pipelineStatus === 'error' && (
                  <div className="error-animation">
                    <svg className="crossmark" viewBox="0 0 52 52">
                      <circle
                        className="crossmark__circle"
                        cx="26"
                        cy="26"
                        r="25"
                        fill="none"
                      />
                      <path
                        className="crossmark__cross"
                        fill="none"
                        d="M16 16 36 36 M36 16 16 36"
                      />
                    </svg>
                    <span>Pipeline failed!</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ),
        commit: branch?.commit || {},
      },
      position: {
        x: 100 + index * 300, // Spread horizontally
        y: 350, // Position below default branch
      },
      style: {
        background: '#f0f0f0',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '10px',
        width: '200px',
      },
    }));

    // ... rest of your createNodesAndEdges function remains the same ...
    // Connect default branch to project
    const defaultBranchEdge = {
      id: 'edge-project-to-default',
      source: 'project-root',
      target: defaultBranch.name,
      style: {
        stroke: '#2ea44f',
        strokeWidth: 2,
      },
    };

    // Connect other branches to default branch (not to project)
    const branchEdges = otherBranches.map((branch) => ({
      id: `edge-default-to-${branch?.name || ''}`,
      source: defaultBranch.name,
      target: branch?.name || '',
      style: {
        stroke: '#58a6ff',
        strokeWidth: 2,
      },
    }));

    // Additional edges between branches based on commit history
    const commitEdges = [];
    branches.forEach((branch) => {
      if (branch?.commit?.parent_ids?.length > 0) {
        branch?.commit.parent_ids?.forEach((parentId) => {
          const parentBranch = branches.find(
            (b) => b?.commit?.id === parentId
              || b?.commit?.parent_ids?.includes(parentId),
          );
          if (parentBranch && parentBranch.name !== branch.name) {
            commitEdges.push({
              id: `e${parentBranch?.name || ''}-${branch?.name || ''}`,
              source: parentBranch?.name || '',
              target: branch?.name || '',
              animated: true,
              style: {
                stroke: branch?.default ? '#2ea44f' : '#58a6ff',
                strokeDasharray: '5,5',
              },
            });
          }
        });
      }
    });

    setNodes([projectNode, defaultBranchNode, ...otherBranchNodes]);
    setEdges([defaultBranchEdge, ...branchEdges, ...commitEdges]);
  }, [
    branches,
    projectName,
    setNodes,
    setEdges,
    createPipelineForSelectedBranch,
    activeBranch,
    pipelineStatus,
  ]);

  useEffect(() => {
    createNodesAndEdges();
  }, [branches, createNodesAndEdges]);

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

GitBranchGraph.propTypes = {
  branches: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      default: PropTypes.bool,
      commit: PropTypes.shape({
        id: PropTypes.string.isRequired,
        short_id: PropTypes.string.isRequired,
        author_name: PropTypes.string.isRequired,
        author_email: PropTypes.string.isRequired,
        authored_date: PropTypes.string.isRequired,
        parent_ids: PropTypes.arrayOf(PropTypes.string),
      }).isRequired,
    }),
  ).isRequired,
  projectName: PropTypes.string,
};

GitBranchGraph.defaultProps = {
  projectName: '',
};

export default GitBranchGraph;
