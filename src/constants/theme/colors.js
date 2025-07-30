// theme/colors.js
import { hexToRGBA } from '../../helpers/commonValue';

const baseColors = {
  primary: '#101010',
  secondary: '#FFCC1B',
  secondaryTwo: '#FFE896',
  background: '#fffdf7',
  third: '#FFEFB8',
  text: {
    primary: '#333333',
    secondary: '#000000',
    tertiary: '#263238',
    active: '#457B55',
    inactive: '#E8C856',
  },
  status: {
    error: '#f8371d',
    success: '#d9e7c6',
    active: '#BDE6CA',
    inactive: '#FEF5D7',
  },
  link: '#4080E0',
  white: '#FFFFFF',
};

const generateColorVariants = (baseColor, prefix) => {
  const variants = {};
  [10, 20, 25, 30, 40, 50, 60, 70, 80, 90].forEach((opacity) => {
    variants[`${prefix}${opacity}`] = hexToRGBA(baseColor, opacity / 100);
  });
  return variants;
};

export const colors = {
  pc: baseColors.primary,
  sc: baseColors.secondary,
  lc: baseColors.link,
  txtTwoC: baseColors.text.secondary,
  ...generateColorVariants(baseColors.primary, 'pc'),
  ...generateColorVariants(baseColors.secondary, 'sc'),
  ...generateColorVariants(baseColors.link, 'lc'),
  ...generateColorVariants(baseColors.text.secondary, 'txtTwoC'),
};
