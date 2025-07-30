import React, { useState } from 'react';
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
import 'codemirror/mode/xml/xml';
import 'codemirror/mode/javascript/javascript';
import 'codemirror/mode/css/css';
import { Controlled as ControlledEditor } from 'react-codemirror2';
import { FaExpandAlt, FaCompressAlt } from 'react-icons/fa';
import PropTypes from 'prop-types';

import './css.scss';

const CustomEditor = ({
  language,
  displayName,
  value,
  onChange,
  isReadOnly = false,
}) => {
  const [open, setOpen] = useState(true);

  function handleChange(editor, data, selectedValue) {
    onChange(selectedValue, data, editor);
  }

  return (
    <div className={`editor-container ${open ? '' : 'collapsed'}`}>
      <div className="editor-title">
        {displayName}
        <button
          type="button"
          className="expand-collapse-btn"
          onClick={() => setOpen((prevOpen) => !prevOpen)}
        >
          {open ? <FaCompressAlt /> : <FaExpandAlt />}
        </button>
      </div>
      <ControlledEditor
        // eslint-disable-next-line react/jsx-no-bind
        onBeforeChange={handleChange}
        value={value}
        className="code-mirror-wrapper"
        options={{
          lineWrapping: true,
          lint: true,
          mode: language,
          theme: 'material',
          lineNumbers: true,
          autoCloseBrackets: language === 'application/json', // Optional: Helps with JSON formatting
          matchBrackets: language === 'application/json',
          readOnly: isReadOnly, // Makes the editor read-only
        }}
        editorProps={{
          readOnly: 'nocursor', // Disables editing & hides the cursor
        }}
      />
    </div>
  );
};

CustomEditor.propTypes = {
  language: PropTypes.string.isRequired,
  displayName: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  isReadOnly: PropTypes.bool,
};

CustomEditor.defaultProps = {
  //   customClass: '',
  isReadOnly: false,
};

export default CustomEditor;
