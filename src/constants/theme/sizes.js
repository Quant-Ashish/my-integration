// theme/sizes.js
const generateSizeScale = () => {
  const sizes = {};

  // Generate sizes from 1px to 50px
  for (let i = 1; i <= 50; i += 1) {
    sizes[`s${i}`] = `${i}px`;
  }

  // Add your custom larger sizes
  const customSizes = {
    s77: '77px',
    s146: '146px',
    s170: '170px',
    s400: '400px',
    s499: '499px',
    s600: '600px',
    s700: '700px',
    s800: '800px',
    s888: '888px',
  };

  return { ...sizes, ...customSizes };
};

export const sizes = generateSizeScale();
