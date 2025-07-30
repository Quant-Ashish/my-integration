/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

import './customcard.scss';

const CustomCard = ({
  uniqueId,
  allDetails = {},
  title,
  buttons = [],
  cardDetails = [],
  onClickIconButton = () => {},
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isHovering, setIsHovering] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState(null);

  const handleMouseEnter = (iconDetails) => {
    setHoveredIcon(iconDetails);
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setHoveredIcon(null);
    setIsHovering(false);
  };

  const toggleAccordion = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      key={uniqueId}
      className={`custom-card ${isExpanded ? 'expanded' : ''}`}
    >
      <div
        className={
          isExpanded
            ? 'card-header-expanded d-flex align-items-center'
            : 'card-header d-flex align-items-center'
        }
        tabIndex={0}
        onKeyPress={() => {}}
        role="button"
        onClick={toggleAccordion}
      >
        <h3 className="card-title">{title}</h3>
        {/* Right side dynamic icon buttons */}
        <div className="card-buttons d-flex align-items-center">
          {buttons?.length > 0 && (
            <>
              {buttons.map((btn) => (
                <div
                  key={btn?.id}
                  role="button"
                  tabIndex="0"
                  onKeyDown={() => {}}
                  className={
                    hoveredIcon?.id === btn?.id
                      ? isHovering
                        ? 'btn ms-1 me-1 px-3 py-2 customIconButton icon-button-tooltip'
                        : 'btn ms-1 me-1 px-3 py-2 customIconuBtton icon-button-tooltip'
                      : 'btn ms-1 me-1 px-3 py-2 customIconButton icon-button-tooltip'
                  }
                  onClick={(e) => {
                    e.stopPropagation(); // prevent accordion toggle
                    onClickIconButton(btn, uniqueId, allDetails);
                  }}
                  data-tooltip={btn?.title} // Add this line
                >
                  <figure className="figure align-items-center justify-content-center">
                    <img
                      src={
                        hoveredIcon?.id === btn?.id
                          ? isHovering
                            ? btn?.iconHover
                            : btn?.icon
                          : btn?.icon
                      }
                      className="icon-3d"
                      alt={btn?.title}
                      height="35"
                      width="35"
                      onMouseEnter={() => handleMouseEnter(btn)}
                      onMouseLeave={handleMouseLeave}
                    />
                  </figure>
                </div>
              ))}
            </>
          )}

          <span className="card-icon">
            {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
          </span>
        </div>
      </div>

      {isExpanded && (
        <div className="card-content">
          <div className="row p-0">
            {cardDetails.map((item) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 py-2"
                key={item.id}
              >
                <div className="field-label">{item.label || ''}</div>
                <div className="field-value">{item.value || '-'}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

CustomCard.propTypes = {
  uniqueId: PropTypes?.id,
  allDetails: PropTypes.node,
  title: PropTypes.string.isRequired,
  cardDetails: PropTypes.arrayOf({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.node,
    ]),
  }).isRequired,
  buttons: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired,
      icon: PropTypes.node,
      onClick: PropTypes.func,
    }),
  ),
  onClickIconButton: PropTypes.func,
  defaultExpanded: PropTypes.bool,
};

CustomCard.defaultProps = {
  uniqueId: 0,
  allDetails: {},
  defaultExpanded: false,
  buttons: [],
  onClickIconButton: () => {},
};

export default CustomCard;
