import React from 'react';
import PropTypes from 'prop-types';
import { footerJson } from '../../../json/Footer';
import './FooterPage.scss';

const FooterComponent = ({ config = footerJson }) => (
  <div className="pageFooter d-flex align-items-center justify-content-center w-100">
    {config?.copyright || ''}
  </div>
);

FooterComponent.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  config: PropTypes.object,
};

FooterComponent.defaultProps = {
  config: footerJson,
};

export default FooterComponent;
