import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { renderOrgChart } from './Logic';

const OrgChartComponent = ({ data }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current && data?.length > 0) {
      renderOrgChart(chartRef.current, data);
    }
  }, [data]);

  return (
    <div style={{ overflowX: 'auto', height: '600px' }}>
      <svg ref={chartRef} width={1200} height={600} />
    </div>
  );
};

OrgChartComponent.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  data: PropTypes.array.isRequired,
};

export default OrgChartComponent;
