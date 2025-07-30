import styled from 'styled-components';

import theme from '../../constants/theme';

// Styled Components
export const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
  width: 100%;
`;

export const ListHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const TitleSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const HeaderIcon = styled.div`
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};

  img {
    height: 2rem;
    width: auto;
  }
`;

export const HeaderTitle = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: ${() => theme?.txtOneC};
`;

export const ActionButtonsContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;

  @media (max-width: 576px) {
    width: 100%;
    justify-content: flex-end;
  }
`;

export const TabFilter = styled.div`
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
`;

export const TabButton = styled.button`
  padding: 0.75rem 1rem;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: 4px;
  font-family: var(--tfm);
  white-space: nowrap;
  transition: all 0.2s;
  color: ${() => theme.txtOneC};

  &:hover {
    background-color: #f1f5f9;
  }

  &.active {
    background-color: #e2e8f0;
    font-family: var(--tfb);
  }
`;

export const TabCount = styled.span`
  margin-left: 0.5rem;
  background-color: #e2e8f0;
  padding: 0.15rem 0.5rem;
  border-radius: 10px;
  font-size: 0.8rem;
  font-family: var(--tfm);
`;

export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const DateInputContainer = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
`;

export const DateInputGroup = styled.div`
  display: flex;
  width: 100%;
`;

export const DateInputIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 15px;
  border: none;
  border-radius: 8px 0 0 8px;
  font-size: 14px;
  color: #555;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3),
    0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-right: none;
  cursor: pointer;

  &:hover {
    background: linear-gradient(135deg, #ffffff 0%, #f1f3f5 100%);
  }
`;

export const DateInputField = styled.input`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 12px 15px;
  border: none;
  border-radius: 0 8px 8px 0;
  min-width: 280px;
  font-size: 14px;
  font-family: var(--pfm);
  color: #333;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3),
    0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-left: none;

  &:focus {
    outline: none;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
      0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
    background: linear-gradient(135deg, #ffffff 0%, #f1f3f5 100%);
  }

  &::placeholder {
    color: #aaa;
    font-family: var(--pfm);
  }

  &:hover {
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
      0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
  }
`;

export const TopSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

export const ButtonSection = styled.div`
  display: flex;
  gap: 0.75rem;
  width: 100%;

  & > button {
    flex: 1;
  }

  @media (min-width: 768px) {
    flex: 0 0 auto;
    width: auto;

    & > button {
      flex: 0 0 auto;
    }
  }
`;

export const SearchInput = styled.input`
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  padding: 12px 40px 12px 15px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-family: var(--pfm);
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
    font-family: var(--pfm);
  }

  &:hover {
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
      0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
  }
      width: 100%;
`;

export const CalendarWrapper = styled.div`
  width: 100%;

  @media (min-width: 768px) {
    width: auto;
  }
    .react-datepicker-wrapper{
    width: 100%;
    }

  .react-datepicker {
    font-family: var(--pfm);
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    z-index: 1000;
  }

  .react-datepicker-popper {
    z-index: 1001 !important;
  }
`;

export const SearchFilterBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

export const ResponsiveWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    flex: 1;
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 0.75rem;
  width: 100%;

  & > button {
    flex: 1;
  }

  @media (min-width: 768px) {
    width: auto;
    flex: 0 0 auto;

    & > button {
      flex: 0 0 auto;
    }
  }
`;

export const SearchSection = styled.div`
  width: 100%;

  @media (min-width: 768px) {
    flex: 1;
    min-width: 200px;
    // max-width: 400px;
  }
`;

export const FilterSection = styled.div`
  width: 100%;

  @media (min-width: 768px) {
    width: auto;
    flex: 0 0 auto;
  }
`;
