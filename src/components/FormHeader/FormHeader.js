import PropTypes from 'prop-types';
import CustomButton from '../CustomButton';
import './FormHeader.scss';

const FormHeader = ({
  title, icon, showButtons, onBack, onNext, backText, nextText,
}) => (
  <div className="w-100 d-flex align-items-center justify-content-between gap-2 py-3 formheader">
    <div className="d-flex align-items-center gap-2">
      {icon && <img src={icon} alt="icon" />}
      <span className="header-title">{title}</span>
    </div>
    {showButtons && (
    <div className="btncontainer d-flex justify-content-end gap-3">
      <CustomButton title={backText} onClick={onBack} />
      <CustomButton title={nextText} isFilled onClick={onNext} />
    </div>
    )}
  </div>
);

// ✅ Prop Types
FormHeader.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.string,
  showButtons: PropTypes.bool,
  onBack: PropTypes.func,
  onNext: PropTypes.func,
  backText: PropTypes.string,
  nextText: PropTypes.string,
};

// ✅ Default Props
FormHeader.defaultProps = {
  icon: null,
  showButtons: true,
  onBack: () => {},
  onNext: () => {},
  backText: 'Back',
  nextText: 'Next',
};

export default FormHeader;
