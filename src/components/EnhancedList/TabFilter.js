/* eslint-disable no-nested-ternary */
import PropTypes from 'prop-types';

const TabFilterBar = ({ tabList = [], selected, onSelect = () => {} }) => (
  <ul className="w-100 nav nav-tabs gap-3 mb-2">
    {tabList.map((tab) => (
      <li className="nav-item " key={tab?.name}>
        <button
          type="button"
          className={`tab-link ${selected === tab?.name ? 'active' : ''} py-2`}
          onClick={() => onSelect(tab?.name)}
        >
          <span className="tab-title-text">
            {tab.name}
            {tab.count !== null && (
              <span
                className={`badge ${
                  tab?.name === 'Active'
                    ? 'tab-active'
                    : tab?.name === 'Inactive'
                      ? 'tab-inActive'
                      : 'bg-secondary'
                } ms-2`}
              >
                {tab?.count || 0}
              </span>
            )}
          </span>
        </button>
      </li>
    ))}
  </ul>
);

TabFilterBar.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  tabList: PropTypes.array.isRequired,
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default TabFilterBar;
