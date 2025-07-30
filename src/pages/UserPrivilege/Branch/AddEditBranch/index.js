import React from 'react';
import { ArcherContainer, ArcherElement } from 'react-archer';

const AddEditBranch = () => (
  <ArcherContainer strokeColor="black">
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <ArcherElement
        id="element1"
        relations={[
          {
            targetId: 'element2',
            targetAnchor: 'top',
            sourceAnchor: 'bottom',
            style: { strokeDasharray: '5,5' },
          },
        ]}
      >
        <div
          style={{
            marginTop: '50px',
            width: '100px',
            height: '60px',
            border: '1px solid black',
          }}
        >
          Box 1
        </div>
      </ArcherElement>

      <ArcherElement id="element2">
        <div
          style={{
            marginTop: '200px',
            width: '100px',
            height: '60px',
            border: '1px solid black',
          }}
        >
          Box 2
        </div>
      </ArcherElement>
    </div>
  </ArcherContainer>
);

export default AddEditBranch;
