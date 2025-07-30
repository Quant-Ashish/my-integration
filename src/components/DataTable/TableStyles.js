import styled, { css, keyframes } from 'styled-components';

// Animation for status changes
export const pulse = keyframes`
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
`;

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled components
export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  margin: 20px 0;
  position: relative;
  border-radius: 12px;
  background: linear-gradient(145deg, #ffffff, #f8f9fa);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08), 0 12px 24px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12), 0 16px 32px rgba(0, 0, 0, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.8);
    transform: translateY(-1px);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 8px;
    background: linear-gradient(
      to right,
      rgba(0, 0, 0, 0.03) 0%,
      rgba(0, 0, 0, 0.01) 50%,
      rgba(0, 0, 0, 0.03) 100%
    );
    border-radius: 12px 12px 0 0;
  }

  @media (max-width: 768px) {
    overflow-x: visible;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.06), 0 8px 16px rgba(0, 0, 0, 0.04);

    &:hover {
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08),
        0 12px 24px rgba(0, 0, 0, 0.06);
      transform: none;
    }
  }
`;

export const TableControls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  flex-wrap: wrap;
  gap: 10px;
`;

export const GlobalSearch = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  //   width: 100%;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));

  input {
    padding: 12px 40px 12px 15px;
    border: none;
    width: 100%;
    border-radius: 8px;
    min-width: 280px;
    font-size: 14px;
    color: #333;
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3),
      0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    border: 1px solid rgba(0, 0, 0, 0.1);

    &:focus {
      outline: none;
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
        0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
      background: linear-gradient(135deg, #ffffff 0%, #f1f3f5 100%);
    }

    &::placeholder {
      color: #aaa;
      font-weight: 300;
    }
  }

  svg {
    position: absolute;
    right: 15px;
    color: #666;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.1));
    transition: all 0.3s ease;
  }

  &:hover {
    svg {
      color: #444;
      transform: scale(1.05);
    }

    input {
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
        0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
    }
  }
`;

export const ControlButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

// const ControlButton = styled.button`
//   background: #fff;
//   border: 1px solid #ddd;
//   color: #333;
//   cursor: pointer;
//   padding: 8px 12px;
//   border-radius: 4px;
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   transition: all 0.3s;
//   font-size: 14px;

//   &:hover {
//     background-color: #f5f5f5;
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }
// `;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const TableHeader = styled.thead`
  background-color: #000;
  color: #fff;
`;

export const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #f9f9f9;
  }
  &:nth-child(odd) {
    background-color: #fff;
  }
  &:hover {
    background-color: #f1f1f1;
  }

  ${(props) => props.$selected
    && css`
      background-color: #e3f2fd !important;
    `}

  ${(props) => props.$customStyle
    && css`
      ${props.$customStyle}
    `}
`;

// const TableHeaderCell = styled.th`
//   padding: 16px 12px;
//   text-align: left;
//   font-family: var(--tfm);
//   padding: 12px;
//   //   font-weight: 600;
//   position: relative;
//   cursor: pointer;
//   user-select: none;
//   white-space: nowrap;

//   &:hover {
//     background-color: #333;
//   }

//   ${(props) => props.$resizable
//     && css`
//       resize: horizontal;
//       overflow: auto;
//       min-width: 100px;
//       max-width: 300px;
//     `}

//   ${(props) => props.$isDragging
//     && css`
//       opacity: 0.5;
//       background-color: #555;
//     `}
// `;

export const TableHeaderCell = styled.th`
  padding: 16px 12px;
  text-align: left;
  position: relative;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  z-index: 1;
  will-change: transform, box-shadow;
  backface-visibility: hidden;

  /* Modern gradient background */
  //   background: linear-gradient(145deg, #f8f9fa, #e9ecef);
  //   color: #495057;
  //   border-bottom: 3px solid #dee2e6;

  background: linear-gradient(145deg, #2d3035, #212529);
  color: #f8f9fa;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.5);
  border-bottom: 3px solid #ced4da;

  /* 3D shadow effect */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);

  /* Text styling */
  font-family: var(--tfm);
  font-size: var(--s15);
  //   text-shadow: 0 1px 1px rgba(255, 255, 255, 0.8);
  letter-spacing: 0.5px;

  /* Hover effect - lifts and darkens slightly */
  &:hover {
    // background: linear-gradient(145deg, #e9ecef, #dee2e6);
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.8);
    color: #212529;
    // border-bottom-color: #adb5bd;
    background: linear-gradient(145deg, #dee2e6, #ced4da);
    border-bottom-color: #adb5bd;
  }

  /* Active/sorted state */
  &:active,
  &.sorted {
    color: #212529;
    background: linear-gradient(145deg, #e9ecef, #ced4da);
    border-bottom-color: #6c757d;
  }

  /* Resizable handle indicator */
  ${(props) => props.$resizable
    && css`
      resize: horizontal;
      overflow: auto;
      min-width: 100px;
      max-width: 300px;
      border-right: 2px dashed rgba(0, 0, 0, 0.1);

      &:hover {
        border-right-color: rgba(0, 0, 0, 0.2);
      }
    `}

  /* Dragging state */
  ${(props) => props.$isDragging
    && css`
      opacity: 0.8;
      background: linear-gradient(145deg, #e9ecef, #ced4da);
      box-shadow: 0 0 15px rgba(0, 0, 0, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.5);
      transform: scale(1.02) translateY(-1px);
      z-index: 10;
    `}

  /* Sort indicator animation */
  .sort-icon {
    transition: transform 0.3s ease;
    margin-left: 8px;
    display: inline-block;
  }

  &:hover .sort-icon {
    transform: scale(1.2);
  }

  /* Column divider effect */
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    right: 0;
    top: 20%;
    height: 60%;
    width: 1px;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(0, 0, 0, 0.1) 50%,
      transparent 100%
    );
  }

  /* Pulsing animation for important columns */
  @keyframes pulse-glow {
    0% {
      box-shadow: inset 0 0 0 0 rgba(13, 110, 253, 0.2);
    }
    100% {
      box-shadow: inset 0 0 10px 2px rgba(13, 110, 253, 0);
    }
  }

  &.important {
    animation: pulse-glow 2s infinite alternate;
    border-left: 2px solid rgba(13, 110, 253, 0.3);
    border-right: 2px solid rgba(13, 110, 253, 0.3);
  }
`;

export const TableCell = styled.td`
  font-family: var(--tfm);
  padding: 12px;
  border-bottom: 1px solid #e0e0e0;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  position: relative;
`;

export const CellContent = styled.div`
  font-family: var(--tfm);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  position: relative;
  cursor: default;

  //   &:hover > .tooltip {
  //     visibility: visible;
  //     opacity: 1;
  //     white-space: normal; /* Allow wrapping */
  //     width: max-content;
  //     max-width: 400px;
  //     word-break: break-word;
  //   }
`;

export const TooltipContainer = styled.div`
  position: fixed;
  z-index: 9999;
  pointer-events: none;
`;

// const TooltipContent = styled.div`
//   background: rgba(0, 0, 0, 0.9);
//   color: white;
//   padding: 8px 12px;
//   border-radius: 4px;
//   max-width: 300px;
//   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//   transform: translate(-50%, -100%);
//   position: relative;

//   &::after {
//     content: '';
//     position: absolute;
//     top: 100%;
//     left: 50%;
//     transform: translateX(-50%);
//     border-width: 6px;
//     border-style: solid;
//     border-color: rgba(0, 0, 0, 0.9) transparent transparent transparent;
//   }
// `;

export const TooltipContent = styled.div`
  background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
  color: #fff;
  padding: 10px 16px;
  border-radius: 8px;
  max-width: 300px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2), 0 8px 24px rgba(0, 0, 0, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transform: translate(-50%, -100%) perspective(500px) rotateX(-5deg);
  transform-origin: bottom center;
  position: relative;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  opacity: 0;
  transition: opacity 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55),
    transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  will-change: transform, opacity;

  /* 3D depth effect */
  &::before {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    right: 4px;
    bottom: -4px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: inherit;
    z-index: -1;
    filter: blur(4px);
    transition: all 0.3s ease;
  }

  /* Tooltip arrow with 3D effect */
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%) perspective(500px) rotateX(15deg);
    border-width: 8px;
    border-style: solid;
    border-color: rgba(30, 30, 30, 0.95) transparent transparent transparent;
    filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.3));
    transition: all 0.3s ease;
  }

  /* Hover/focus state */
  ${({ $visible }) => $visible
    && css`
      opacity: 1;
      transform: translate(-50%, calc(-100% - 5px)) perspective(500px)
        rotateX(0deg);

      &::before {
        bottom: -6px;
      }

      &::after {
        transform: translateX(-50%) perspective(500px) rotateX(0deg);
        border-width: 10px;
      }
    `}

  /* Content styling */
  p {
    margin: 0;
    line-height: 1.4;
    text-shadow: 0 1px 1px rgba(0, 0, 0, 0.5);
    font-size: 14px;
  }

  /* Beautiful text highlight */
  strong {
    color: #fff;
    font-weight: 600;
    text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
  }
  // Add to TooltipContent styled component
  ${({ $variant }) => $variant === 'success'
    && css`
      background: linear-gradient(145deg, #2a7a2a, #1a5a1a);
      &::after {
        border-color: #1a5a1a transparent transparent transparent;
      }
    `}
`;

export const CheckboxCell = styled.td`
  padding: 12px;
  border-bottom: 1px solid #e0e0e0;
  width: 40px;
  text-align: center;
`;

export const ActionButtonsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 100%;
  padding: 4px;
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  color: #333;
  cursor: pointer;
  margin: 0;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  flex-shrink: 0;
  transform-style: preserve-3d;
  perspective: 500px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.05);

  /* 3D effect on hover */
  &:hover {
    color: #000;
    background-color: #f0f0f0;
    transform: translateY(-2px) rotateX(10deg) scale(1.05);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 12px rgba(0, 0, 0, 0.1),
      0 0 0 2px rgba(0, 0, 0, 0.05) inset;

    &::after {
      opacity: 1;
      transform: translateY(4px) scale(0.95);
    }

    & > .tooltip {
      visibility: visible;
      opacity: 1;
      transform: translateY(-5px);
    }
  }

  /* Subtle 3D "floor shadow" effect */
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 10%;
    width: 80%;
    height: 20%;
    background: rgba(0, 0, 0, 0.1);
    border-radius: 50%;
    filter: blur(4px);
    opacity: 0;
    transition: all 0.3s ease;
    transform: translateY(8px) scale(0.8);
    z-index: -1;
  }

  &:active {
    transform: translateY(0) scale(0.98);
    transition: all 0.1s ease;
  }

  &:disabled {
    color: #ccc;
    cursor: not-allowed;
    background-color: transparent;
    transform: none;
    box-shadow: none;

    &::after {
      display: none;
    }
  }

  ${(props) => props.$variant === 'icon'
    && css`
      font-size: 18px;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
    `}

  ${(props) => props.$variant === 'text'
    && css`
      font-family: var(--tfm);
      padding: 8px 12px;
      border: 1px solid #ddd;
      background: linear-gradient(to bottom, #fff, #f9f9f9);
    `}

    &:disabled {
    color: #ccc;
    cursor: not-allowed;
    background-color: transparent;
    transform: none !important;
    box-shadow: none !important;
    pointer-events: none; /* This prevents any mouse events */

    &::after {
      display: none;
    }

    /* Specific styles for icon variant when disabled */
    ${(props) => props.$variant === 'icon'
      && css`
        opacity: 0.6;
        background-color: rgba(0, 0, 0, 0.05);
      `}

       & > .tooltip {
    bottom: calc(100% + 12px);
    left: 50%;
    transform: translateX(-50%);
    
    @media (max-width: 768px) {
      bottom: auto;
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      
      &::after {
        top: auto;
        bottom: 100%;
        border-color: transparent transparent rgba(0,0,0,0.9) transparent;
      }
    }
  }
`;

export const StatusIndicator = styled.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;

  ${(props) => props.$status === 'active'
    && css`
      background-color: #4caf50;
      animation: ${pulse} 2s infinite;
    `}

  ${(props) => props.$status === 'inactive'
    && css`
      background-color: #f44336;
    `}

  ${(props) => props.$status === 'pending'
    && css`
      background-color: #ffc107;
      animation: ${pulse} 2s infinite;
    `}
`;

export const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 0;
  flex-wrap: wrap;
  gap: 5px;
`;

// const PaginationButton = styled.button`
//   background-color: ${(props) => (props.$active ? '#000' : '#fff')};
//   color: ${(props) => (props.$active ? '#fff' : '#000')};
//   border: 1px solid #ddd;
//   padding: 8px 16px;
//   margin: 0 4px;
//   cursor: pointer;
//   transition: all 0.3s;
//   border-radius: 4px;

//   &:hover:not(:disabled) {
//     background-color: #333;
//     color: #fff;
//   }

//   &:disabled {
//     cursor: not-allowed;
//     opacity: 0.6;
//   }
// `;

export const SortIcon = styled.span`
  margin-left: 5px;
`;

export const FilterIcon = styled.span`
  margin-left: 5px;
  opacity: ${(props) => (props.$active ? 1 : 0.3)};
  transition: opacity 0.3s;
`;

export const DropdownMenu = styled.div`
  position: absolute;
  right: 0;
  top: 100%;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  animation: ${fadeIn} 0.2s ease-out;
  min-width: 200px;
`;

export const DropdownItem = styled.div`
  padding: 10px 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: #f5f5f5;
  }
`;

export const CheckboxInput = styled.input.attrs({ type: 'checkbox' })`
  cursor: pointer;
`;

export const DragHandle = styled.span`
  cursor: move;
  opacity: 0.5;
  transition: opacity 0.3s;

  &:hover {
    opacity: 1;
  }
`;

export const ColumnDragHandle = styled.span`
  cursor: move;
  opacity: 0.5;
  margin-right: 8px;
  transition: opacity 0.3s;

  &:hover {
    opacity: 1;
  }
`;

// export const EmptyState = styled.div`
//   padding: 40px;
//   text-align: center;
//   color: #777;
//   border-bottom: 1px solid #e0e0e0;
//   font-family: var(--tfb);
//   font-size: var(--s20);
// `;

// export const EmptyState = styled.div`
//   padding: 40px;
//   text-align: center;
//   color: #777;
//   font-family: var(--tfb);
//   font-size: var(--s20);
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 20px;

//   &::before {
//     content: "";
//     display: block;
//     width: 120px;
//     height: 120px;
//     background: #000;
//     border-radius: 50%;
//     position: relative;
//     animation: float 3s ease-in-out infinite;
//     box-shadow:
//       0 0 0 5px white,
//       0 0 0 10px black,
//       0 0 0 15px white,
//       0 0 0 20px rgba(0,0,0,0.1);
//   }

//   @keyframes float {
//     0%, 100% {
//       transform: translateY(0) rotateX(0) rotateY(0);
//       box-shadow:
//         0 0 0 5px white,
//         0 0 0 10px black,
//         0 0 0 15px white,
//         0 5px 15px rgba(0,0,0,0.3);
//     }
//     50% {
//       transform: translateY(-20px) rotateX(10deg) rotateY(10deg);
//       box-shadow:
//         0 0 0 5px white,
//         0 0 0 10px black,
//         0 0 0 15px white,
//         0 15px 25px rgba(0,0,0,0.2);
//     }
//   }
// `;

export const EmptyState = styled.div`
  padding: 40px;
  text-align: center;
  color: #777;
  font-family: var(--tfb);
  font-size: var(--s20);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  .cube-container {
    width: 100px;
    height: 100px;
    perspective: 500px;
    margin: 0 auto 20px;
  }

  .cube {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    animation: rotate 8s infinite linear;
  }

  .cube-face {
    position: absolute;
    width: 100%;
    height: 100%;
    border: 2px solid #000;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: bold;
  }

  .cube-face.front {
    transform: rotateY(0deg) translateZ(50px);
  }
  .cube-face.back {
    transform: rotateY(180deg) translateZ(50px);
  }
  .cube-face.right {
    transform: rotateY(90deg) translateZ(50px);
  }
  .cube-face.left {
    transform: rotateY(-90deg) translateZ(50px);
  }
  .cube-face.top {
    transform: rotateX(90deg) translateZ(50px);
  }
  .cube-face.bottom {
    transform: rotateX(-90deg) translateZ(50px);
  }

  @keyframes rotate {
    from {
      transform: rotateX(0) rotateY(0);
    }
    to {
      transform: rotateX(360deg) rotateY(360deg);
    }
  }
`;

export const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
`;

export const ResponsiveTable = styled.div`
  display: none;
  width: 100%;

  @media (max-width: 768px) {
    display: block;
  }
`;

export const ResponsiveCard = styled.div`
  padding: 15px;
  border-bottom: 1px solid #e0e0e0;
  background-color: ${(props) => (props.$index % 2 === 0 ? '#fff' : '#f9f9f9')};

  &:hover {
    background-color: #f1f1f1;
  }
`;

export const CardRow = styled.div`
  display: flex;
  margin-bottom: 8px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const CardLabel = styled.span`
  font-weight: 600;
  min-width: 100px;
  color: #333;
`;

export const CardValue = styled.span`
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;

  /* Mobile tooltip fix */
  @media (max-width: 768px) {
    &:hover > .tooltip,
    &:active > .tooltip,
    &:focus > .tooltip {
      visibility: visible;
      opacity: 1;
      transform: translateY(-5px);
    }
  }
`;

export const ButtonIcon = styled.img`
  display: inline-block;
  vertical-align: middle;
  ${({ $hasTitle }) => $hasTitle && 'margin-right: 0.5rem;'}
  ${({ $disabled }) => $disabled && 'opacity: 0.6;'}
`;
