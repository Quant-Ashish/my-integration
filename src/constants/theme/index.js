// theme/index.js
import { colors } from './colors';
import { sizes } from './sizes';
import { typography } from './typography';

const theme = {
  ...colors,
  ...typography,
  ...sizes,
};

export default theme;
